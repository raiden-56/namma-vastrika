/* Namma Vastrika — drawn artwork.
   Everything on the rack (sarees, half sarees and blouses on hangers), the small
   piece thumbnails, the arch frames and the icons are drawn here as SVG, from the
   colours given in data.js. Swap in photographs later by giving a rack piece a
   `photo` (and `photoBack`) in data.js. */
(function () {
  'use strict';

  var NV = window.NV = window.NV || {};
  var n = 0;
  function uid(p) { n += 1; return p + n; }

  /* ---------------------------------------------------------------- colour */
  function rgb(c) {
    c = c.replace('#', '');
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
  }
  function mix(a, b, t) {
    a = rgb(a); b = rgb(b);
    return '#' + [0, 1, 2].map(function (i) {
      var v = Math.round(a[i] + (b[i] - a[i]) * t).toString(16);
      return v.length < 2 ? '0' + v : v;
    }).join('');
  }
  function shade(c, t) { return mix(c, '#000000', t); }
  function tint(c, t) { return mix(c, '#ffffff', t); }

  /* ---------------------------------------------------------------- hanger */
  function hanger() {
    var g = uid('wd');
    return '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#b0703f"/><stop offset=".55" stop-color="#8a4f29"/><stop offset="1" stop-color="#5f3218"/></linearGradient></defs>' +
      '<path d="M110 52V39c0-9 14-11 14-21 0-8-8-13-15-11-6 2-9 7-8 12" fill="none" stroke="#7d838b" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M110 52V39c0-9 14-11 14-21 0-8-8-13-15-11-6 2-9 7-8 12" fill="none" stroke="#d5d9de" stroke-width="1.1" stroke-linecap="round" transform="translate(-.8 -.6)"/>' +
      '<path d="M110 52 24 100h172Z" fill="none" stroke="url(#' + g + ')" stroke-width="9.5" stroke-linejoin="round"/>' +
      '<path d="M110 50 30 96" fill="none" stroke="#d79a66" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>';
  }

  /* fold shading shared by every drape */
  function folds(x0, x1, strong) {
    var g = uid('fd');
    var k = strong ? 1 : 0.72;
    var stops = [
      [0, '#000', 0.34], [0.07, '#fff', 0.16], [0.16, '#000', 0.2], [0.27, '#fff', 0.2],
      [0.38, '#000', 0.24], [0.5, '#fff', 0.12], [0.6, '#000', 0.18], [0.71, '#fff', 0.18],
      [0.82, '#000', 0.22], [0.92, '#fff', 0.1], [1, '#000', 0.36]
    ].map(function (s) {
      return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '" stop-opacity="' + (s[2] * k).toFixed(3) + '"/>';
    }).join('');
    return {
      id: g,
      defs: '<linearGradient id="' + g + '" gradientUnits="userSpaceOnUse" x1="' + x0 + '" y1="0" x2="' + x1 + '" y2="0">' + stops + '</linearGradient>'
    };
  }

  /* ---------------------------------------------------------------- weaves */
  function weave(a) {
    var p = uid('wv');
    var body = a.body, alt = a.alt || shade(a.body, 0.25), line = a.line || tint(a.body, 0.3);
    var inner;
    switch (a.weave) {
      case 'check':
        inner = '<rect width="30" height="30" fill="' + body + '"/>' +
          '<rect width="11" height="30" fill="' + alt + '" opacity=".66"/><rect width="30" height="11" fill="' + alt + '" opacity=".66"/>' +
          '<rect x="18" width="3.2" height="30" fill="' + line + '" opacity=".85"/><rect y="18" width="30" height="3.2" fill="' + line + '" opacity=".85"/>' +
          '<rect x="25" width="1.2" height="30" fill="#fff" opacity=".4"/><rect y="25" width="30" height="1.2" fill="#fff" opacity=".4"/>';
        return { fill: 'url(#' + p + ')', defs: '<pattern id="' + p + '" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-3)">' + inner + '</pattern>' };
      case 'gingham':
        inner = '<rect width="18" height="18" fill="' + body + '"/>' +
          '<rect width="9" height="18" fill="' + alt + '" opacity=".72"/><rect width="18" height="9" fill="' + alt + '" opacity=".72"/>' +
          '<rect x="13" width="1.4" height="18" fill="' + line + '" opacity=".8"/><rect y="13" width="18" height="1.4" fill="' + line + '" opacity=".8"/>';
        return { fill: 'url(#' + p + ')', defs: '<pattern id="' + p + '" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-3)">' + inner + '</pattern>' };
      case 'stripe':
        inner = '<rect width="26" height="12" fill="' + body + '"/>' +
          '<rect x="3" width="3" height="12" fill="' + alt + '"/><rect x="8" width="1" height="12" fill="' + alt + '" opacity=".8"/>' +
          '<rect x="17" width="1" height="12" fill="' + line + '" opacity=".7"/>' +
          '<circle cx="4.5" cy="6" r=".9" fill="' + shade(alt, 0.3) + '"/>';
        return { fill: 'url(#' + p + ')', defs: '<pattern id="' + p + '" width="26" height="12" patternUnits="userSpaceOnUse">' + inner + '</pattern>' };
      case 'butta':
        inner = '<rect width="26" height="26" fill="' + body + '"/>' +
          '<path d="M6.5 3.2l2.6 3.3-2.6 3.3-2.6-3.3zM19.5 16.2l2.6 3.3-2.6 3.3-2.6-3.3z" fill="' + alt + '"/>' +
          '<circle cx="6.5" cy="6.5" r=".8" fill="' + tint(alt, 0.5) + '"/><circle cx="19.5" cy="19.5" r=".8" fill="' + tint(alt, 0.5) + '"/>';
        return { fill: 'url(#' + p + ')', defs: '<pattern id="' + p + '" width="26" height="26" patternUnits="userSpaceOnUse">' + inner + '</pattern>' };
      case 'brocade':
        inner = '<rect width="20" height="20" fill="' + body + '"/>' +
          '<circle cx="10" cy="10" r="5.6" fill="none" stroke="' + line + '" stroke-width="1"/>' +
          '<path d="M10 6.4l2.6 3.6-2.6 3.6-2.6-3.6z" fill="' + alt + '"/>' +
          '<circle cx="0" cy="0" r="2" fill="' + alt + '"/><circle cx="20" cy="0" r="2" fill="' + alt + '"/>' +
          '<circle cx="0" cy="20" r="2" fill="' + alt + '"/><circle cx="20" cy="20" r="2" fill="' + alt + '"/>' +
          '<circle cx="10" cy="10" r=".9" fill="' + tint(line, 0.4) + '"/>';
        return { fill: 'url(#' + p + ')', defs: '<pattern id="' + p + '" width="20" height="20" patternUnits="userSpaceOnUse">' + inner + '</pattern>' };
      case 'temple':
        return {
          fill: 'url(#' + p + ')',
          defs: '<linearGradient id="' + p + '" gradientUnits="userSpaceOnUse" x1="20" y1="90" x2="200" y2="330">' +
            '<stop offset="0" stop-color="' + body + '"/><stop offset=".5" stop-color="' + alt + '"/><stop offset="1" stop-color="' + body + '"/></linearGradient>'
        };
      default:
        return { fill: body, defs: '' };
    }
  }

  /* zari border that follows a wavy hem */
  function hemBorder(hem, col, wide, clipId) {
    var w = wide ? 64 : 24;
    var up = w / 2 - 1;
    var out = '<g clip-path="url(#' + clipId + ')">' +
      '<path d="' + hem + '" transform="translate(0 ' + (-up) + ')" fill="none" stroke="' + col + '" stroke-width="' + w + '"/>' +
      '<path d="' + hem + '" transform="translate(0 ' + (-up) + ')" fill="none" stroke="' + tint(col, 0.55) + '" stroke-width="3" stroke-dasharray="1.4 5.2" stroke-linecap="round"/>' +
      '<path d="' + hem + '" transform="translate(0 ' + (-(w - 3)) + ')" fill="none" stroke="' + shade(col, 0.35) + '" stroke-width="1.4"/>' +
      '<path d="' + hem + '" transform="translate(0 ' + (-(w - 7)) + ')" fill="none" stroke="' + tint(col, 0.5) + '" stroke-width=".9"/>';
    if (wide) {
      out += '<path d="' + hem + '" transform="translate(0 -22)" fill="none" stroke="' + shade(col, 0.3) + '" stroke-width="5"/>' +
        '<path d="' + hem + '" transform="translate(0 -44)" fill="none" stroke="' + shade(col, 0.3) + '" stroke-width="2"/>' +
        '<path d="' + hem + '" transform="translate(0 -33)" fill="none" stroke="' + tint(col, 0.6) + '" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>';
    }
    return out + '</g>';
  }

  /* ----------------------------------------------------------------- saree */
  var FRONT = 'M34 98H176C180 170 184 246 190 312Q172 324 154 314T118 316T82 314T46 318T22 310C28 244 32 170 34 98Z';
  var FRONT_HEM = 'M196 312Q172 324 154 314T118 316T82 314T46 318T16 310';
  var BACK = 'M52 98H186C190 180 197 262 205 336Q188 347 170 338T134 340T98 338T64 343Z';
  var BACK_HEM = 'M211 336Q188 347 170 338T134 340T98 338T58 343';

  function saree(a, view) {
    var w = weave(a), f = folds(20, 206, true);
    var cf = uid('cf'), cb = uid('cb');
    var border = a.border || '#d2ab4a';
    var back = view === 'back';
    var drape =
      '<path d="' + BACK + '" fill="' + w.fill + '"/>' +
      '<path d="' + BACK + '" fill="#000" opacity=".2"/>' +
      hemBorder(BACK_HEM, shade(border, 0.12), back, cb) +
      '<path d="' + BACK + '" fill="url(#' + f.id + ')" opacity=".9"/>' +
      '<path d="' + FRONT + '" fill="' + w.fill + '"/>' +
      hemBorder(FRONT_HEM, border, back, cf) +
      '<path d="' + FRONT + '" fill="url(#' + f.id + ')"/>' +
      '<path d="M34 98H176l.5 9H33.6Z" fill="#fff" opacity=".2"/>' +
      '<path d="M33.5 108H176.6" stroke="#000" stroke-opacity=".22" stroke-width="1.2"/>' +
      '<path d="M190 312C184 246 180 170 176 98" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1.4"/>';
    return '<svg viewBox="0 0 220 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' + w.defs + f.defs +
      '<clipPath id="' + cf + '"><path d="' + FRONT + '"/></clipPath>' +
      '<clipPath id="' + cb + '"><path d="' + BACK + '"/></clipPath></defs>' +
      hanger() +
      '<g' + (back ? ' transform="translate(220 0) scale(-1 1)"' : '') + '>' + drape + '</g>' +
      '</svg>';
  }

  /* ------------------------------------------------------------ half saree */
  var SKIRT = 'M72 104H148L198 320Q176 332 154 322T110 324T66 322T22 320Z';
  var SKIRT_HEM = 'M204 320Q176 332 154 322T110 324T66 322T16 320';
  var DAVANI = 'M120 60 172 90C182 150 190 206 198 262Q188 270 178 263L164 268C160 214 154 162 146 112L104 88Z';

  function half(a, view) {
    var f = folds(20, 200, true), f2 = folds(100, 200, false);
    var cs = uid('cs'), cd = uid('cd');
    var back = view === 'back';
    var border = a.border || '#d9b450';
    var body =
      '<path d="' + SKIRT + '" fill="' + a.body + '"/>' +
      '<g clip-path="url(#' + cs + ')">' +
      '<path d="' + SKIRT_HEM + '" transform="translate(0 -17)" fill="none" stroke="' + border + '" stroke-width="36"/>' +
      '<path d="' + SKIRT_HEM + '" transform="translate(0 -17)" fill="none" stroke="' + a.alt + '" stroke-width="9"/>' +
      '<path d="' + SKIRT_HEM + '" transform="translate(0 -30)" fill="none" stroke="' + tint(border, 0.55) + '" stroke-width="3" stroke-dasharray="1.4 5.2" stroke-linecap="round"/>' +
      '<path d="' + SKIRT_HEM + '" transform="translate(0 -5)" fill="none" stroke="' + tint(border, 0.55) + '" stroke-width="3" stroke-dasharray="1.4 5.2" stroke-linecap="round"/>' +
      '<path d="' + SKIRT_HEM + '" transform="translate(0 -36)" fill="none" stroke="' + shade(border, 0.35) + '" stroke-width="1.3"/>' +
      '</g>' +
      '<path d="' + SKIRT + '" fill="url(#' + f.id + ')"/>' +
      '<path d="M72 104H148l2.6 11H69.4Z" fill="' + a.alt + '"/>' +
      '<path d="M72 104H148l2.6 11H69.4Z" fill="url(#' + f.id + ')" opacity=".6"/>' +
      '<rect x="80" y="96" width="9" height="12" rx="2" fill="#8f949b"/><rect x="131" y="96" width="9" height="12" rx="2" fill="#8f949b"/>';
    var scarf =
      '<path d="' + DAVANI + '" fill="' + a.alt + '"/>' +
      '<g clip-path="url(#' + cd + ')">' +
      '<path d="M172 90C182 150 190 206 198 262" fill="none" stroke="' + border + '" stroke-width="13"/>' +
      '<path d="M169 92C179 150 187 206 195 262" fill="none" stroke="' + tint(border, 0.55) + '" stroke-width="2.2" stroke-dasharray="1.2 4.6" stroke-linecap="round"/>' +
      '<path d="M200 258Q188 270 178 263L162 268" fill="none" stroke="' + border + '" stroke-width="16"/>' +
      '</g>' +
      '<path d="' + DAVANI + '" fill="url(#' + f2.id + ')" opacity=".85"/>';
    return '<svg viewBox="0 0 220 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' + f.defs + f2.defs +
      '<clipPath id="' + cs + '"><path d="' + SKIRT + '"/></clipPath>' +
      '<clipPath id="' + cd + '"><path d="' + DAVANI + '"/></clipPath></defs>' +
      hanger() +
      '<g' + (back ? ' transform="translate(220 0) scale(-1 1)"' : '') + '>' + body + (back ? '' : scarf) + '</g>' +
      (back ? '<g transform="translate(220 0) scale(-1 1)" opacity=".96">' + scarf + '</g>' : '') +
      '</svg>';
  }

  /* ---------------------------------------------------------------- blouse */
  function blouseShape(a, full, view) {
    var back = view === 'back';
    var neck = a.neck || 'round';
    var nl = 84, nr = 136, cut;
    if (back) {
      cut = 'C84 176 136 176 136 92';
    } else if (neck === 'square') {
      cut = 'V124Q84 128 88 128H132Q136 128 136 124V92';
    } else if (neck === 'boat') {
      nl = 76; nr = 144;
      cut = 'Q110 116 144 92';
    } else {
      cut = 'C84 134 136 134 136 92';
    }
    var sleeveR = full ? 'L212 238 188 248 158 136' : 'L198 150 174 168 158 136';
    var sleeveL = full ? 'L62 136 32 248 8 238' : 'L62 136 46 168 22 150';
    var d = 'M' + nl + ' 92' + cut + 'L162 100' + sleeveR + 'L154 232Q110 246 66 232' + sleeveL + 'L58 100Z';
    var neckLine = 'M' + nl + ' 92' + cut;
    var cuffs = full
      ? 'M10.5 233 35 243M209.5 233 185 243'
      : 'M25 146 49 164M195 146 171 164';
    return { d: d, neck: neckLine, cuffs: cuffs, back: back };
  }

  function blouseBody(a, full, view, withHanger) {
    var s = blouseShape(a, full, view);
    var g = uid('bl'), c = uid('bc');
    var trim = a.trim || '#e3cf9a';
    var body = a.body;
    var out = '<defs><linearGradient id="' + g + '" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="212" y2="0">' +
      '<stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".2" stop-color="#000" stop-opacity=".1"/>' +
      '<stop offset=".34" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity=".18"/>' +
      '<stop offset=".66" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>' +
      '<clipPath id="' + c + '"><path d="' + s.d + '"/></clipPath></defs>';
    if (withHanger) out += hanger();
    out += '<path d="' + s.d + '" fill="' + body + '"/>' +
      '<g clip-path="url(#' + c + ')">' +
      '<path d="M0 0H62L66 240H0ZM220 0H158L154 240H220Z" fill="#000" opacity=".1"/>' +
      '<path d="' + s.cuffs + '" fill="none" stroke="' + trim + '" stroke-width="11"/>' +
      '<path d="' + s.cuffs + '" fill="none" stroke="' + shade(trim, 0.3) + '" stroke-width="3.4" stroke-dasharray="1.2 4.4" stroke-linecap="round"/>' +
      '<path d="M66 229Q110 243 154 229" fill="none" stroke="' + trim + '" stroke-width="4" opacity=".9"/>' +
      '</g>' +
      '<path d="' + s.d + '" fill="url(#' + g + ')"/>' +
      '<path d="M90 ' + (s.back ? 150 : 128) + 'C87 164 88 204 93 238M130 ' + (s.back ? 150 : 128) + 'C133 164 132 204 127 238" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1"/>' +
      '<path d="M62 136 58 100M158 136 162 100" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.1"/>' +
      '<path d="' + s.neck + '" fill="none" stroke="' + trim + '" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="' + s.neck + '" fill="none" stroke="' + shade(trim, 0.32) + '" stroke-width="2.6" stroke-dasharray="1.2 4.2" stroke-linecap="round"/>';
    if (s.back) {
      out += '<path d="M110 160V238" stroke="#000" stroke-opacity=".28" stroke-width="1" stroke-dasharray="2 5"/>' +
        '<path d="M88 104C104 118 116 118 132 104M92 106C100 150 100 170 98 196M128 106C120 150 122 172 124 200" fill="none" stroke="' + trim + '" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M98 196l-3.4 12h6.8zM124 200l-3.4 12h6.8z" fill="' + trim + '"/>' +
        '<circle cx="98" cy="196" r="2.6" fill="' + shade(trim, 0.25) + '"/><circle cx="124" cy="200" r="2.6" fill="' + shade(trim, 0.25) + '"/>';
    }
    return out;
  }

  function blouse(a, full, view) {
    return '<svg viewBox="0 0 220 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g transform="translate(0 4)">' + blouseBody(a, full, view, true) + '</g></svg>';
  }

  /* One call for any rack piece. */
  function piece(item, view) {
    var a = item.art || {};
    if (item.kind === 'saree') return saree(a, view);
    if (item.kind === 'half') return half(a, view);
    return blouse(a, item.kind === 'blouse-full', view);
  }

  /* ------------------------------------------------- "in this look" thumbs */
  function thumb(type, tones) {
    var s = tones[0], b = tones[1], bl = tones[2];
    var gold = '#c79a3b', goldL = '#ecd28a', goldD = '#8f6a1e';
    var inner = '';
    switch (type.toLowerCase()) {
      case 'saree':
        inner =
          '<path d="M16 46 40 53 58 44V28L34 21 16 30Z" fill="' + shade(s, 0.18) + '"/>' +
          '<path d="M16 30 40 37 58 28 34 21Z" fill="' + tint(s, 0.12) + '"/>' +
          '<path d="M16 30V46L40 53V37Z" fill="' + s + '"/>' +
          '<path d="M16 39.5 40 46.5V53L16 46Z" fill="' + b + '"/>' +
          '<path d="M40 46.5 58 37.5V44L40 53Z" fill="' + shade(b, 0.22) + '"/>' +
          '<path d="M16 41.5 40 48.5" stroke="' + tint(b, 0.6) + '" stroke-width="1" stroke-dasharray="1 3" fill="none"/>' +
          '<path d="M22 28.6 46 35.6M28 26 52 33" stroke="' + shade(s, 0.16) + '" stroke-width=".8" fill="none"/>' +
          '<path d="M24 33.8l1.6 2-1.6 2-1.6-2zM33 36.4l1.6 2-1.6 2-1.6-2z" fill="' + b + '"/>';
        break;
      case 'blouse':
        inner = '<g transform="translate(6.3 -15.5) scale(.27)">' +
          blouseBody({ body: bl, trim: b, neck: 'round' }, false, 'front', false) + '</g>';
        break;
      case 'choker':
        inner =
          '<path d="M13 25Q36 51 59 25" fill="none" stroke="' + gold + '" stroke-width="6.5" stroke-linecap="round"/>' +
          '<path d="M13 25Q36 51 59 25" fill="none" stroke="' + goldL + '" stroke-width="1.6" stroke-dasharray=".6 3.4" stroke-linecap="round"/>' +
          [[20, 33.6], [28, 37.6], [36, 39], [44, 37.6], [52, 33.6]].map(function (p) {
            return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" fill="' + bl + '" stroke="' + goldD + '" stroke-width=".7"/>';
          }).join('') +
          '<path d="M36 42.5l3.6 5.6-3.6 5.4-3.6-5.4z" fill="' + gold + '"/><circle cx="36" cy="48" r="1.7" fill="' + bl + '"/>' +
          '<circle cx="26" cy="44" r="1.5" fill="' + goldL + '"/><circle cx="46" cy="44" r="1.5" fill="' + goldL + '"/>';
        break;
      case 'jhumkas':
        inner = [24, 48].map(function (x) {
          return '<circle cx="' + x + '" cy="20" r="4.4" fill="' + gold + '"/><circle cx="' + x + '" cy="20" r="1.8" fill="' + bl + '"/>' +
            '<path d="M' + x + ' 24.4v3.4" stroke="' + goldD + '" stroke-width="1.4"/>' +
            '<path d="M' + (x - 9) + ' 42a9 12 0 0 1 18 0Z" fill="' + gold + '"/>' +
            '<path d="M' + (x - 9) + ' 42a9 12 0 0 1 18 0" fill="none" stroke="' + goldL + '" stroke-width="1" stroke-dasharray=".8 2.6"/>' +
            '<rect x="' + (x - 10) + '" y="41" width="20" height="3" rx="1.5" fill="' + goldD + '"/>' +
            [-7, -3.5, 0, 3.5, 7].map(function (o) {
              return '<circle cx="' + (x + o) + '" cy="47" r="1.6" fill="' + (o === 0 ? bl : goldL) + '"/>';
            }).join('');
        }).join('');
        break;
      case 'ottiyanam':
        inner =
          '<path d="M8 33Q36 45 64 33" fill="none" stroke="' + gold + '" stroke-width="8" stroke-linecap="round"/>' +
          '<path d="M8 30.4Q36 42.4 64 30.4M8 35.6Q36 47.6 64 35.6" fill="none" stroke="' + goldD + '" stroke-width=".8"/>' +
          '<path d="M10 33Q36 45 62 33" fill="none" stroke="' + goldL + '" stroke-width="1.8" stroke-dasharray=".6 3.6" stroke-linecap="round"/>' +
          '<path d="M36 28.5l9 10.4-9 9.6-9-9.6z" fill="' + gold + '" stroke="' + goldD + '" stroke-width=".8"/>' +
          '<circle cx="36" cy="38.6" r="3.2" fill="' + bl + '"/>' +
          '<circle cx="36" cy="51" r="1.6" fill="' + goldL + '"/><circle cx="31" cy="48.6" r="1.3" fill="' + goldL + '"/><circle cx="41" cy="48.6" r="1.3" fill="' + goldL + '"/>';
        break;
      default: /* bangles */
        inner = [0, 1, 2, 3, 4, 5].map(function (i) {
          var y = 22 + i * 5.6, col = i % 2 ? bl : gold;
          return '<ellipse cx="36" cy="' + y + '" rx="19" ry="6.4" fill="none" stroke="' + shade(col, 0.28) + '" stroke-width="4.6"/>' +
            '<ellipse cx="36" cy="' + (y - 0.6) + '" rx="19" ry="6.4" fill="none" stroke="' + col + '" stroke-width="3.4"/>' +
            '<path d="M20 ' + (y - 3.4) + 'a19 6.4 0 0 1 14-3" fill="none" stroke="' + tint(col, 0.55) + '" stroke-width="1" stroke-linecap="round"/>';
        }).join('');
    }
    return '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + '</svg>';
  }

  /* ---------------------------------------------------------------- arches
     Paths in a 0..1 box so they stretch to any size. */
  var ARCH = {
    gopuram: 'M0,1V0.43H0.06V0.37C0.06,0.25 0.22,0.22 0.36,0.13C0.44,0.08 0.485,0.04 0.5,0C0.515,0.04 0.56,0.08 0.64,0.13C0.78,0.22 0.94,0.25 0.94,0.37V0.43H1V1Z',
    cusp: 'M0,1V0.4Q0,0.27 0.115,0.25Q0.125,0.13 0.3,0.115Q0.33,0.02 0.5,0Q0.67,0.02 0.7,0.115Q0.875,0.13 0.885,0.25Q1,0.27 1,0.4V1Z'
  };

  function archFrame(type, cls) {
    return '<svg class="arch-frame ' + (cls || '') + '" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + ARCH[type] + '" fill="none" stroke="currentColor" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>';
  }

  var FINIAL = '<svg class="finial" viewBox="0 0 20 34" aria-hidden="true"><path d="M10 0l1.5 9h-3z"/><circle cx="10" cy="11.2" r="2.7"/>' +
    '<rect x="5.4" y="14.4" width="9.2" height="2.4" rx="1.2"/><path d="M7 17.6h6l2 6H5z"/>' +
    '<rect x="3.8" y="24.4" width="12.4" height="2.3" rx="1.1"/><rect x="8.7" y="26.7" width="2.6" height="7.3"/></svg>';

  /* ----------------------------------------------------------------- icons */
  var ICONS = {
    heart: '<path d="M12 20.3s-7.2-4.4-7.2-9.9A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.2 2.4c0 5.5-7.2 9.9-7.2 9.9Z"/>',
    bag: '<path d="M6 8.5h12l1 11.5H5L6 8.5Z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    cart: '<path d="M3.5 5h2.4l2 9.6h9.4l1.7-7H7"/><circle cx="9.3" cy="18.6" r="1.3"/><circle cx="16.3" cy="18.6" r="1.3"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    'arrow-up': '<path d="M7.5 16.5l9-9M9 7.5h7.5V15"/>',
    left: '<path d="M14.5 6l-6 6 6 6"/>',
    right: '<path d="M9.5 6l6 6-6 6"/>',
    play: '<path d="M8.5 5.8v12.4L18.6 12Z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M9 6v12M15 6v12" stroke-width="2.4"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    whatsapp: '<path d="M12 3.4a8.6 8.6 0 0 0-7.4 13L3.4 20.6l4.3-1.1A8.6 8.6 0 1 0 12 3.4Z"/><path d="M9.3 8.2c-.5.4-.8 1-.7 1.8.3 2.400 2.800 4.900 5.200 5.300.8.100 1.500-.2 1.900-.700l-1.700-1.400-.9.600c-.900-.4-1.700-1.200-2.100-2.100l.6-.9-1.400-1.700Z"/>',
    sound: '<path d="M4 10v4h3.4L12 18V6L7.4 10H4Z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 7a7.2 7.2 0 0 1 0 10"/>',
    mute: '<path d="M4 10v4h3.4L12 18V6L7.4 10H4Z"/><path d="M16 9.5l4.5 5M20.5 9.5 16 14.5"/>',
    lotus: '<path d="M12 3.2c3 4 3.4 7.9 0 11.8-3.4-3.9-3-7.800 0-11.8Z"/><path d="M3.6 9.300c3.900.3 6.700 2.300 8.400 5.700-4 .7-7.300-1.200-8.400-5.700Z"/><path d="M20.400 9.300c-3.900.3-6.700 2.300-8.400 5.700 4 .7 7.300-1.200 8.400-5.700Z"/><path d="M5 18.400c4.400 2.200 9.600 2.200 14 0"/>'
  };

  function icon(name, cls) {
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  NV.art = {
    piece: piece, thumb: thumb, archFrame: archFrame, ARCH: ARCH, FINIAL: FINIAL, icon: icon,
    shade: shade, tint: tint, mix: mix
  };
})();
