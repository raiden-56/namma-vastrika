/* Namma Vastrika — studio cutouts.
   The demo photos are shot on a flat studio backdrop. This removes that backdrop in the
   browser (canvas chroma key) so a model can stand on the white stage or a coloured card.
   When you have your own transparent PNGs, set `cut: false` on the item in data.js and
   this step is skipped. */
(function () {
  'use strict';

  var cache = new Map();

  function load(src) {
    return new Promise(function (resolve, reject) {
      var im = new Image();
      im.crossOrigin = 'anonymous';
      im.decoding = 'async';
      im.onload = function () { resolve(im); };
      im.onerror = function () { reject(new Error('image failed: ' + src)); };
      im.src = src;
    });
  }

  function median(arr) {
    var a = Array.prototype.slice.call(arr).sort(function (x, y) { return x - y; });
    return a.length ? a[a.length >> 1] : 0;
  }

  function process(im, opts) {
    var maxH = opts.maxH || 880;
    var s = Math.min(1, maxH / im.naturalHeight);
    var w = Math.round(im.naturalWidth * s);
    var h = Math.round(im.naturalHeight * s);
    // optional clip: [left, top, right, bottom] as fractions of the photo, to leave a prop out
    var clip = opts.clip || [0, 0, 1, 1];
    var sx = im.naturalWidth * clip[0], sy = im.naturalHeight * clip[1];
    var sw = im.naturalWidth * (clip[2] - clip[0]), sh = im.naturalHeight * (clip[3] - clip[1]);
    w = Math.round(sw * s); h = Math.round(sh * s);
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
    var id = ctx.getImageData(0, 0, w, h);
    var d = id.data;
    var n = w * h;

    // 1. Backdrop colour: hue / saturation / value of the frame's top and side strips.
    var topRows = Math.max(4, Math.round(h * 0.05));
    var sideCols = Math.max(4, Math.round(w * 0.04));
    var x, y, i, p, sum;
    var hue = new Float32Array(n), sat = new Float32Array(n), val = new Float32Array(n);
    for (i = 0; i < n; i++) {
      p = i * 4;
      var R = d[p], G = d[p + 1], B = d[p + 2];
      var mx = R > G ? (R > B ? R : B) : (G > B ? G : B);
      var mn = R < G ? (R < B ? R : B) : (G < B ? G : B);
      var df = mx - mn, hh = 0;
      if (df > 0) {
        if (mx === R) hh = ((G - B) / df) % 6;
        else if (mx === G) hh = (B - R) / df + 2;
        else hh = (R - G) / df + 4;
        hh *= 60; if (hh < 0) hh += 360;
      }
      hue[i] = hh; sat[i] = mx ? df / mx : 0; val[i] = mx / 255;
    }
    var cs = 0, sn = 0, ss = [], vs = [], rs = [], gs = [];
    for (y = 0; y < Math.round(h * 0.6); y += 2) {
      for (x = 0; x < w; x += 2) {
        if (y >= topRows && x >= sideCols && x < w - sideCols) continue;
        i = y * w + x; p = i * 4;
        cs += Math.cos(hue[i] * Math.PI / 180) * sat[i];
        sn += Math.sin(hue[i] * Math.PI / 180) * sat[i];
        ss.push(sat[i]); vs.push(val[i]);
        sum = d[p] + d[p + 1] + d[p + 2] + 1;
        rs.push(d[p] / sum); gs.push(d[p + 1] / sum);
      }
    }
    var bH = Math.atan2(sn, cs) * 180 / Math.PI; if (bH < 0) bH += 360;
    var bS = median(ss), bV = median(vs), br = median(rs), bg = median(gs);
    var vivid = bS > 0.4;                                  // coloured paper vs white / grey

    // 2. How far each pixel is from the backdrop (below 1 = could be backdrop).
    var dist = new Float32Array(n);
    var sure = new Uint8Array(n);                          // unmistakably backdrop
    var lean = new Float32Array(n);                        // how much backdrop colour it carries
    var hueTol = opts.hueTol || 17, sFloor = bS * 0.55;
    for (i = 0; i < n; i++) {
      if (vivid) {
        if (val[i] < 0.07) { dist[i] = 2; continue; }      // near-black: hair, never backdrop
        var dh = Math.abs(hue[i] - bH); if (dh > 180) dh = 360 - dh;
        var a1 = dh / hueTol;
        var b1 = 1 + (sFloor - sat[i]) / 0.12;
        dist[i] = a1 > b1 ? a1 : b1;
        if (dh < hueTol * 0.5 && sat[i] > bS * 0.8 && val[i] > bV * 0.45) sure[i] = 1;
        var l = (1 - dh / 42) * (sat[i] / bS);
        lean[i] = l < 0 ? 0 : l > 1 ? 1 : l;
      } else {
        p = i * 4;
        sum = d[p] + d[p + 1] + d[p + 2] + 1;
        var dr = d[p] / sum - br, dg = d[p + 1] / sum - bg;
        var cd = Math.sqrt(dr * dr + dg * dg) + Math.abs(val[i] - bV) * 0.25;
        dist[i] = cd / 0.09;
        if (cd < 0.04) sure[i] = 1;
        lean[i] = cd < 0.2 ? 1 - cd / 0.2 : 0;
      }
    }

    // 3. Flood from the frame edge through backdrop-like pixels.
    var mask = new Uint8Array(n);                           // 1 = backdrop
    var stack = new Int32Array(n);
    var sp = 0;
    function seed(ix) { if (!mask[ix] && dist[ix] < 1) { mask[ix] = 1; stack[sp++] = ix; } }
    for (x = 0; x < w; x++) { seed(x); seed((h - 1) * w + x); }
    for (y = 0; y < h; y++) { seed(y * w); seed(y * w + w - 1); }
    while (sp) {
      var q = stack[--sp];
      var qx = q % w;
      if (qx > 0) seed(q - 1);
      if (qx < w - 1) seed(q + 1);
      if (q >= w) seed(q - w);
      if (q < n - w) seed(q + w);
    }

    // 4. Pockets of backdrop the flood cannot reach (between an arm and the waist).
    var seen = new Uint8Array(n);
    var minArea = Math.round(n * 0.0016);
    var comp, k, cq, cx, m, t, nb;
    for (i = 0; i < n; i++) {
      if (mask[i] || seen[i] || !sure[i]) continue;
      comp = [i]; seen[i] = 1;
      for (k = 0; k < comp.length; k++) {
        cq = comp[k]; cx = cq % w;
        nb = [cx > 0 ? cq - 1 : -1, cx < w - 1 ? cq + 1 : -1, cq >= w ? cq - w : -1, cq < n - w ? cq + w : -1];
        for (t = 0; t < 4; t++) {
          m = nb[t];
          if (m >= 0 && !seen[m] && !mask[m] && sure[m]) { seen[m] = 1; comp.push(m); }
        }
      }
      if (comp.length >= minArea) for (k = 0; k < comp.length; k++) mask[comp[k]] = 1;
    }

    // 4b. Keep the figure, drop stray specks left floating in the backdrop.
    var label = new Int32Array(n), sizes = [0], cur = 0, best = 0;
    for (i = 0; i < n; i++) {
      if (mask[i] || label[i]) continue;
      cur++; comp = [i]; label[i] = cur;
      for (k = 0; k < comp.length; k++) {
        cq = comp[k]; cx = cq % w;
        nb = [cx > 0 ? cq - 1 : -1, cx < w - 1 ? cq + 1 : -1, cq >= w ? cq - w : -1, cq < n - w ? cq + w : -1];
        for (t = 0; t < 4; t++) {
          m = nb[t];
          if (m >= 0 && !label[m] && !mask[m]) { label[m] = cur; comp.push(m); }
        }
      }
      sizes.push(comp.length);
      if (comp.length > sizes[best]) best = cur;
    }
    for (i = 0; i < n; i++) if (!mask[i] && sizes[label[i]] < sizes[best] * 0.03) mask[i] = 1;

    // 5. Soft edge: blur the mask, pull it in a little to hide the fringe.
    var soft = new Float32Array(n), tmp = new Float32Array(n);
    for (i = 0; i < n; i++) soft[i] = mask[i] ? 0 : 1;
    for (var pass = 0; pass < 2; pass++) {
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        i = y * w + x;
        tmp[i] = (soft[x > 0 ? i - 1 : i] + soft[i] + soft[x < w - 1 ? i + 1 : i]) / 3;
      }
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        i = y * w + x;
        soft[i] = (tmp[y > 0 ? i - w : i] + tmp[i] + tmp[y < h - 1 ? i + w : i]) / 3;
      }
    }

    var minX = w, minY = h, maxX = 0, maxY = 0;
    for (i = 0; i < n; i++) {
      var a = (soft[i] - 0.5) / 0.42;
      a = a < 0 ? 0 : a > 1 ? 1 : a;
      a = a * a * (3 - 2 * a);
      p = i * 4;
      if (a > 0 && lean[i] > 0 && soft[i] < 0.995) {
        // de-spill: an edge pixel still carrying the backdrop colour is neutralised
        var r0 = d[p], g0 = d[p + 1], b0 = d[p + 2];
        var lum = 0.3 * r0 + 0.59 * g0 + 0.11 * b0;
        var ln = lean[i];
        d[p] = r0 + (lum - r0) * ln;
        d[p + 1] = g0 + (lum - g0) * ln;
        d[p + 2] = b0 + (lum - b0) * ln;
        a *= 1 - ln * 0.6;
      }
      d[p + 3] = Math.round(a * 255);
      if (a > 0.06) {
        x = i % w; y = (i / w) | 0;
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
    }
    ctx.putImageData(id, 0, 0);

    // 6. Trim to the figure.
    if (maxX <= minX || maxY <= minY) { minX = 0; minY = 0; maxX = w - 1; maxY = h - 1; }
    var tw = maxX - minX + 1, th = maxY - minY + 1;
    var out = document.createElement('canvas');
    out.width = tw; out.height = th;
    out.getContext('2d').drawImage(c, minX, minY, tw, th, 0, 0, tw, th);
    return { canvas: out, width: tw, height: th, cropped: maxY >= h - 2 };
  }

  function toUrl(canvas) {
    return new Promise(function (resolve) {
      if (canvas.toBlob) {
        canvas.toBlob(function (b) { resolve(b ? URL.createObjectURL(b) : canvas.toDataURL('image/png')); }, 'image/png');
      } else {
        resolve(canvas.toDataURL('image/png'));
      }
    });
  }

  /* Returns { url, width, height, cropped }. Falls back to the untouched photo if the
     browser refuses pixel access. */
  function cutout(src, opts) {
    opts = opts || {};
    var key = src + '|' + (opts.hueTol || '') + '|' + (opts.clip || []).join(',');
    if (cache.has(key)) return cache.get(key);
    var job = load(src).then(function (im) {
      try {
        var r = process(im, opts);
        return toUrl(r.canvas).then(function (url) {
          return { url: url, width: r.width, height: r.height, cropped: r.cropped, cut: true };
        });
      } catch (e) {
        return { url: src, width: im.naturalWidth, height: im.naturalHeight, cropped: true, cut: false };
      }
    }).catch(function () {
      return { url: src, width: 3, height: 4, cropped: true, cut: false };
    });
    cache.set(key, job);
    return job;
  }

  /* Fill an <img data-cut="..."> once its cutout is ready. */
  function apply(img, src, opts) {
    return cutout(src, opts).then(function (r) {
      img.src = r.url;
      img.dataset.ready = '1';
      if (!r.cut) img.dataset.uncut = '1';
      if (r.cropped) img.dataset.cropped = '1';
      img.style.aspectRatio = r.width + ' / ' + r.height;
      return r;
    });
  }

  window.NVCutout = { cutout: cutout, apply: apply };
})();
