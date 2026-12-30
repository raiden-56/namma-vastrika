"""Cut a studio model photo off its flat, single-colour backdrop and save it with a transparent background.

    one photo :  python tools/cutout.py photo.jpg assets/looks/my-look.webp
    a folder  :  python tools/cutout.py --batch tools/cutouts.json PHOTO_FOLDER OUT_FOLDER
                 (cutouts.json maps a file name, without .jpg, to the options below)

Needs:  pip install numpy opencv-python-headless pillow

options (all optional):
  clip  [l,t,r,b]            crop first (fractions of the photo)
  keep  [[[x,y],...], ...]   polylines drawn through garment parts that share the backdrop colour
  keep_w, keep_r             polyline width / radius (px) of the zone re-examined around it
  drop  [[x0,y0,x1,y1],...]  boxes forced to backdrop
  z     strictness of the backdrop match (default 3.5), hole (max filled hole, fraction of image)
  rim_z, rim_br              how boldly backdrop showing beside loose hair is trimmed (defaults 1.8 and 45)"""
import sys, os, json, time
import numpy as np, cv2
from PIL import Image

def k(r): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))

def border_connected(mask):
    n, lab = cv2.connectedComponents(mask.astype(np.uint8), connectivity=4)
    edge = np.unique(np.concatenate([lab[0, :], lab[-1, :], lab[:, 0], lab[:, -1]])); edge = edge[edge != 0]
    return np.isin(lab, edge)

def backdrop_z(bgr):
    """How far (in noise widths) each pixel's colour is from the backdrop, judged at its own brightness."""
    H, W = bgr.shape[:2]
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV); h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    m = max(4, int(0.03 * min(H, W)))
    bd = np.zeros((H, W), bool); bd[:m, :] = True; bd[:, :m] = True; bd[:, -m:] = True
    ok = bd & (s > 110) & (v > 45)
    hist = np.bincount(h[ok].ravel(), minlength=180).astype(np.float64)
    hist = np.convolve(np.concatenate([hist[-3:], hist, hist[:3]]), np.ones(5), 'same')[3:-3]
    h0 = int(hist.argmax())
    hd = np.abs(h.astype(np.int16) - h0); hd = np.minimum(hd, 180 - hd)
    samp = bd & (hd <= 9) & (s > 100)
    f = bgr.astype(np.float32); sm = f.sum(-1) + 1e-3
    r, g, br = f[..., 2] / sm, f[..., 1] / sm, sm / 3.0
    # a prop or a lock of hair touching the frame edge must not be learnt as backdrop
    d0 = np.hypot(r - np.median(r[samp]), g - np.median(g[samp]))
    samp &= d0 <= 6 * (1.4826 * np.median(d0[samp]) + 1e-3)
    cen, mr, mg, sr, sg = [], [], [], [], []
    edges = [18, 40, 60, 80, 100, 120, 140, 165, 256]
    for a, b in zip(edges[:-1], edges[1:]):
        q = samp & (br >= a) & (br < b)
        if q.sum() < 250: continue
        rr, gg = r[q], g[q]; m1, m2 = np.median(rr), np.median(gg)
        cen.append(float(np.median(br[q]))); mr.append(m1); mg.append(m2)
        sr.append(float(np.clip(1.4826 * np.median(np.abs(rr - m1)), 0.0045, 0.02))); sg.append(float(np.clip(1.4826 * np.median(np.abs(gg - m2)), 0.0035, 0.015)))
    cen, mr, mg, sr, sg = map(np.array, (cen, mr, mg, sr, sg))
    # darker than anything sampled: same colour, noise grows as light falls
    lo = cen.min()
    def at(arr, grow=False):
        out = np.interp(br, cen, arr)
        if grow: out = np.where(br < lo, out * (lo / np.maximum(br, 6.0)), out)
        return out
    z = np.sqrt(((r - at(mr)) / at(sr, True)) ** 2 + ((g - at(mg)) / at(sg, True)) ** 2)
    return z, hd, s, v, br, h0

def grab(bgr, mask, iters):
    bgm = np.zeros((1, 65), np.float64); fgm = np.zeros((1, 65), np.float64)
    cv2.grabCut(bgr, mask, None, bgm, fgm, iters, cv2.GC_INIT_WITH_MASK)
    return ((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)).astype(np.uint8)

def cut(src, dst, o, dbg=None):
    t0 = time.time()
    bgr = cv2.imread(src, cv2.IMREAD_COLOR); H, W = bgr.shape[:2]
    if o.get('clip'):
        l, t, r_, b = o['clip']; bgr = bgr[int(t * H):int(b * H), int(l * W):int(r_ * W)].copy(); H, W = bgr.shape[:2]
    z, hd, s, v, br, h0 = backdrop_z(bgr)
    zt = float(o.get('z', 3.5))
    reddish = (hd <= 14) & (s > 70)
    strict = (z <= zt) & reddish
    loose = ((z <= zt * 1.8) & reddish) | ((br < 22) & (hd <= 16) & (s > 120))
    sure_bg = cv2.erode(border_connected(strict).astype(np.uint8), k(3)) > 0
    sure_fg = cv2.erode(((z > zt * 4) & ~loose).astype(np.uint8), k(2)) > 0
    mask = np.full((H, W), cv2.GC_PR_FGD, np.uint8)
    mask[loose] = cv2.GC_PR_BGD; mask[sure_bg] = cv2.GC_BGD; mask[sure_fg & ~sure_bg] = cv2.GC_FGD
    for x0, y0, x1, y1 in o.get('drop', []):
        mask[int(y0 * H):int(y1 * H), int(x0 * W):int(x1 * W)] = cv2.GC_BGD
    init = mask.copy()
    fg = grab(bgr, mask, int(o.get('iters', 4)))
    # garment parts the same colour as the backdrop: re-cut a small window around each hand-drawn line
    kept = np.zeros((H, W), bool)
    for line in o.get('keep', []):
        pts = np.array([[round(x * W), round(y * H)] for x, y in line], np.int32)
        scr = np.zeros((H, W), np.uint8); cv2.polylines(scr, [pts], False, 1, int(o.get('keep_w', 12)), cv2.LINE_8)
        zone = cv2.dilate(scr, k(int(o.get('keep_r', 60)))); kept |= zone > 0
        ys, xs = np.where(zone > 0); pad = 12
        y0, y1, x0, x1 = max(0, ys.min() - pad), min(H, ys.max() + pad), max(0, xs.min() - pad), min(W, xs.max() + pad)
        sub = bgr[y0:y1, x0:x1]; zf = zone[y0:y1, x0:x1] > 0; ff = fg[y0:y1, x0:x1] > 0
        lm = np.where(ff, cv2.GC_FGD, cv2.GC_BGD).astype(np.uint8)
        lm[zf & ~ff] = cv2.GC_PR_BGD
        lm[scr[y0:y1, x0:x1] > 0] = cv2.GC_FGD
        fg[y0:y1, x0:x1] = grab(sub, lm, 6)
    # backdrop showing beside or through loose hair: let the outside creep in over backdrop-coloured rim pixels
    rim = (z <= zt * float(o.get('rim_z', 1.8))) & reddish & (br >= float(o.get('rim_br', 45))) & ~kept; out_ = fg == 0; cross = cv2.getStructuringElement(cv2.MORPH_CROSS, (3, 3))
    for _ in range(int(o.get('rim', 14))):
        out_ = out_ | ((cv2.dilate(out_.astype(np.uint8), cross) > 0) & rim)
    fg[out_] = 0
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg, connectivity=8)
    if n > 1:
        big = st[1:, cv2.CC_STAT_AREA].max()
        for i in range(1, n):
            if st[i, cv2.CC_STAT_AREA] < max(0.02 * big, 0.0015 * H * W): fg[lab == i] = 0
    n, lab, st, _ = cv2.connectedComponentsWithStats(1 - fg, connectivity=4)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < float(o.get('hole', 0.0008)) * H * W: fg[lab == i] = 1
    fg = cv2.medianBlur(fg * 255, 5) // 255
    alpha = cv2.GaussianBlur(cv2.erode(fg, k(1)).astype(np.float32), (0, 0), 1.1)
    alpha = np.clip((alpha - 0.08) / 0.84, 0, 1)
    # pull backdrop colour out of the rim
    spill = np.clip((zt * 3 - z) / (zt * 2), 0, 1) * reddish
    core = (cv2.erode(fg, k(4)) > 0) & (spill < 0.3); cw = core.astype(np.float32)
    num = cv2.GaussianBlur(bgr.astype(np.float32) * cw[..., None], (0, 0), 4); den = cv2.GaussianBlur(cw, (0, 0), 4)
    bleed = num / np.maximum(den, 1e-4)[..., None]
    band = (cv2.dilate(fg, k(3)) > 0) & ~(cv2.erode(fg, k(4)) > 0) & (den > 0.02)
    wsp = (spill * band)[..., None].astype(np.float32)
    out = bgr.astype(np.float32) * (1 - wsp) + bleed * wsp
    rgba = np.dstack([out[..., ::-1], alpha[..., None] * 255]).round().clip(0, 255).astype(np.uint8)
    ys, xs = np.where(alpha > 0.02)
    y0, y1, x0, x1 = max(0, ys.min() - 2), min(H, ys.max() + 3), max(0, xs.min() - 2), min(W, xs.max() + 3)
    im = Image.fromarray(rgba[y0:y1, x0:x1], 'RGBA'); mh = int(o.get('max_h', 1150))
    if im.height > mh: im = im.resize((round(im.width * mh / im.height), mh), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=int(o.get('q', 88)), method=6, alpha_quality=95)
    if dbg:
        vis = bgr.copy()
        vis[init == cv2.GC_BGD] = (vis[init == cv2.GC_BGD] * 0.25).astype(np.uint8)
        vis[init == cv2.GC_PR_BGD] = (vis[init == cv2.GC_PR_BGD] * 0.4 + np.array([160, 60, 0])).clip(0, 255).astype(np.uint8)
        vis[init == cv2.GC_FGD] = (vis[init == cv2.GC_FGD] * 0.6 + np.array([0, 100, 0])).clip(0, 255).astype(np.uint8)
        for line in o.get('keep', []):
            pts = np.array([[round(x * W), round(y * H)] for x, y in line], np.int32); cv2.polylines(vis, [pts], False, (0, 255, 255), 3)
        cv2.imwrite(dbg, vis)
    print('%-20s hue=%3d  %dx%d  %.1fs' % (dst.replace('\\', '/').split('/')[-1], h0, im.width, im.height, time.time() - t0))

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) == 4 and a[0] == '--batch':
        for name, opts in json.load(open(a[1], encoding='utf-8')).items():
            cut(os.path.join(a[2], name + '.jpg'), os.path.join(a[3], name + '.webp'), opts)
    elif len(a) >= 2:
        cut(a[0], a[1], json.loads(a[2]) if len(a) > 2 else {})
    else:
        print(__doc__)
