/* Namma Vastrika — the moving parts of every section below the landing:
   Six Moods · Try the Look (drag carousel) · Pick a Silk (tilt cards) · The Rack
   (hangers, filters, lift-off detail) · Muse Film · Muse Reels (3D arc) · Bridal (curved carousel). */
(function () {
  'use strict';

  var NV = window.NV, D = NV.data, A = NV.art, $ = NV.$, $$ = NV.$$, esc = NV.esc;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';

  /* distance of v from 0 on a ring of n places: result in [-n/2, n/2) */
  function ring(v, n) { v = ((v % n) + n) % n; return v >= n / 2 ? v - n : v; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerpTable(t, a) {
    var i = Math.min(a.length - 1, Math.floor(t)), j = Math.min(a.length - 1, i + 1);
    return a[i] + (a[j] - a[i]) * (t - i);
  }
  /* a card that hops from one end of a ring to the other must not slide across the stage */
  function hop(el, was, now) {
    if (was === undefined || Math.abs(now - was) < 2.5) return;
    el.classList.add('no-anim');
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.remove('no-anim'); }); });
  }
  /* sideways swipe / drag in steps */
  function swipe(el, step) {
    var x0 = null, did = false;
    el.addEventListener('pointerdown', function (e) { x0 = e.clientX; did = false; });
    el.addEventListener('pointermove', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0;
      if (Math.abs(dx) > 70) { step(dx < 0 ? 1 : -1); x0 = e.clientX; did = true; }
    });
    window.addEventListener('pointerup', function () { x0 = null; setTimeout(function () { did = false; }, 0); });
    window.addEventListener('pointercancel', function () { x0 = null; });
    return function () { return did; };
  }

  /* ============================================================ SIX MOODS */
  function initMoods() {
    $('#moodsRow').innerHTML = D.moods.map(function (m) {
      return '<a class="mood" href="#rack" aria-label="' + esc(m.label) + '">' +
        '<div class="mood__arch">' + A.FINIAL +
        '<div class="mood__pic"><i style="background-image:url(' + NV.img(m.photo, 420, 750) + ')"></i></div>' +
        A.archFrame('gopuram') + A.archFrame('gopuram', 'arch-frame--inner') + '</div>' +
        '<span class="mood__label">' + esc(m.label) + '</span></a>';
    }).join('');
  }

  /* ========================================================= TRY THE LOOK
     One number drives everything: `pos`, the look in the middle (it may sit between two looks).
     A spring pulls `pos` towards `target`, and every frame each figure is placed from its distance
     to `pos` using only transform and opacity, so the browser never has to repaint the pictures. */
  function initLook() {
    var track = $('#lookTrack'), list = $('#lookList');
    var looks = D.looks, n = looks.length;
    var pos = clamp(D.lookStart || 0, 0, n - 1), target = pos, vel = 0;
    var figs = [], softs = [], sharps = [], memo = [];
    var W = 0, STEP = 300, raf = 0, lastT = 0, cur = -1, paintTimer = 0;
    var OMEGA = 11;                       // spring stiffness: higher = quicker

    looks.forEach(function (l, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'look__fig';
      b.setAttribute('role', 'option'); b.setAttribute('aria-label', l.name + ' look');
      b.innerHTML = '<span class="look__pose"><img class="look__img" alt="" draggable="false" decoding="async">' +
        '<img class="look__img look__img--soft" alt="" aria-hidden="true" draggable="false" decoding="async"></span>';
      track.appendChild(b); figs.push(b);
      var im = b.getElementsByTagName('img');
      sharps.push(im[0]); softs.push(im[1]); memo.push({});
      im[0].addEventListener('load', function () {
        if (im[1].src !== im[0].src) im[1].src = im[0].src;
        b.classList.add('is-ready');
      });
      b.addEventListener('click', function () { if (!dragged) go(i); });
    });

    NV.whenNear(track, function () {
      looks.forEach(function (l, i) {
        var img = sharps[i];
        if (l.file) img.src = l.file;
        else if (l.cut === false) img.src = NV.img(l.photo, 640);
        else window.NVCutout.apply(img, NV.img(l.photo, 640), l.cut || {});
      });
    });

    function measure() {
      W = track.clientWidth;
      STEP = clamp(W * 0.27, 150, 390);
    }

    function put(i, key, value, el, prop) {
      if (memo[i][key] === value) return;
      memo[i][key] = value; el.style[prop] = value;
    }

    function render() {
      for (var i = 0; i < n; i++) {
        var off = ring(i - pos, n), a = Math.abs(off), f = figs[i];
        var op = clamp(1 - (a - 1.55) / 1.25, 0, 1);
        if (op <= 0) { put(i, 'vis', 'hidden', f, 'visibility'); continue; }
        var soft = clamp(a - 1.05, 0, 1);
        var s = 1 - Math.min(a, 3) * 0.035;
        put(i, 'vis', 'visible', f, 'visibility');
        put(i, 'tf', 'translate3d(calc(-50% + ' + (off * STEP).toFixed(2) + 'px),0,0) scale(' + s.toFixed(4) + ')', f, 'transform');
        put(i, 'op', op.toFixed(3), f, 'opacity');
        put(i, 'z', String(120 - Math.round(a * 10)), f, 'zIndex');
        put(i, 'so', soft.toFixed(3), softs[i], 'opacity');
        put(i, 'sh', (1 - soft * soft).toFixed(3), sharps[i], 'opacity');
      }
    }

    function index() { return ((Math.round(down && dragged ? pos : target) % n) + n) % n; }

    /* the panel follows the look being travelled to; a short wait keeps a fast swipe from rebuilding it five times */
    var want = -1;
    function schedulePaint() {
      var i = index();
      if (i === want) return;
      want = i;
      clearTimeout(paintTimer);
      if (i !== cur) paintTimer = setTimeout(paint, 110);
    }

    function paint() {
      var i = index();
      if (i === cur) return;
      cur = i;
      var l = looks[i], total = 0;
      figs.forEach(function (f, k) { f.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      list.innerHTML = l.pieces.map(function (p, k) {
        total += p[2];
        var key = 'look:' + l.name + ':' + p[0];
        return '<li class="look__item">' +
          '<span class="look__thumb">' + A.thumb(p[0], l.tones) + '<i>' + (k + 1) + '</i></span>' +
          '<span class="look__meta"><small>' + esc(D.brand.short) + ' \u00B7 ' + esc(p[0]) + '</small><b>' + esc(p[1]) + '</b><em>' + NV.rupee(p[2]) + '</em></span>' +
          '<span class="look__acts">' +
          '<button type="button" class="mini" data-wish="' + esc(key) + '" data-name="' + esc(p[1]) + '" data-price="' + p[2] + '" aria-label="Save ' + esc(p[1]) + '" aria-pressed="false">' + A.icon('heart') + '</button>' +
          '<button type="button" class="mini" data-bag data-name="' + esc(p[1]) + '" data-price="' + p[2] + '" aria-label="Add ' + esc(p[1]) + ' to bag">' + A.icon('plus') + '</button>' +
          '</span></li>';
      }).join('');
      list.scrollTop = 0;
      var now = Math.round(total * 0.9);
      $('#lookBundleNote').textContent = 'Bundle all ' + l.pieces.length + ' pieces \u00B7 save 10%';
      $('#lookWas').textContent = NV.rupee(total);
      $('#lookNow').textContent = NV.rupee(now);
      $('#lookCount').textContent = (i + 1) + ' of ' + n + ' \u00B7 ' + l.name;
      var meter = $('#lookMeter');
      meter.style.width = (100 / n) + '%';
      meter.style.transform = 'translateX(' + (i * 100) + '%)';
      var wishBtn = $('#lookWish');
      wishBtn.setAttribute('data-wish', 'look:' + l.name);
      wishBtn.setAttribute('data-name', l.name + ' look');
      wishBtn.setAttribute('data-price', now);
      NV.syncHearts();
    }

    function rest() {
      var turns = Math.floor(target / n) * n;
      pos -= turns; target -= turns; vel = 0;
    }

    function tick(t) {
      raf = 0;
      var dt = clamp((t - lastT) / 1000, 0.001, 0.25); lastT = t;
      if (!(down && dragged)) {
        if (NV.reduced) { pos = target; vel = 0; }
        else {
          /* critically damped spring, in small sub-steps so a dropped frame cannot make it overshoot */
          var k = Math.ceil(dt / 0.004), h = dt / k;
          while (k--) { vel += (-OMEGA * OMEGA * (pos - target) - 2 * OMEGA * vel) * h; pos += vel * h; }
          if (Math.abs(pos - target) < 0.0007 && Math.abs(vel) < 0.01) { pos = target; vel = 0; }
        }
      }
      render(); schedulePaint();
      if (pos !== target || (down && dragged)) raf = requestAnimationFrame(tick);
      else rest();
    }
    function kick() { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); } }

    function go(i) { target = Math.round(target) + ring(i - Math.round(target), n); kick(); }
    function stepBy(d) { target = Math.round(target) + d; kick(); }

    /* drag: the figures follow the finger exactly, and on release the spring carries the throw to the nearest look */
    var down = null, dragged = false, trail = [];
    track.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      down = { x: e.clientX, pos: pos, id: e.pointerId };
      dragged = false; trail = [];
    });
    track.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      if (!dragged) {
        if (Math.abs(dx) < 6) return;
        dragged = true; down.x = e.clientX; down.pos = pos; dx = 0;
        track.classList.add('is-drag');
        try { track.setPointerCapture(down.id); } catch (er) { /* ok */ }
      }
      pos = down.pos - dx / STEP; target = pos; vel = 0;
      trail.push({ t: e.timeStamp, p: pos });
      while (trail.length > 2 && e.timeStamp - trail[0].t > 90) trail.shift();
      kick();
    });
    function up(e) {
      if (!down) return;
      var was = dragged;
      down = null;
      track.classList.remove('is-drag');
      if (!was) return;
      var v = 0;
      if (trail.length > 1) {
        var a = trail[0], b = trail[trail.length - 1];
        if (b.t > a.t && e.timeStamp - b.t < 80) v = (b.p - a.p) / ((b.t - a.t) / 1000);
      }
      v = clamp(v, -9, 9);
      target = Math.round(pos + clamp(v * 0.12, -0.8, 0.8));   // a flick carries at most one look further
      vel = v;
      kick();
      setTimeout(function () { dragged = false; }, 0);
    }
    track.addEventListener('pointerup', up);
    track.addEventListener('pointercancel', up);

    /* sideways scroll: a trackpad moves the row with the fingers; a wheel notch (with shift) moves one look */
    var wheelIdle = 0, wheelLock = 0;
    track.addEventListener('wheel', function (e) {
      var dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
      if (!dx) return;
      e.preventDefault();
      if (e.deltaMode !== 0 || Math.abs(dx) >= 90) {
        if (e.timeStamp < wheelLock) return;
        wheelLock = e.timeStamp + 170;
        stepBy(dx > 0 ? 1 : -1);
        return;
      }
      target = clamp(target + dx / STEP, Math.round(pos) - 1.6, Math.round(pos) + 1.6);
      kick();
      clearTimeout(wheelIdle);
      wheelIdle = setTimeout(function () { target = Math.round(target); kick(); }, 110);
    }, { passive: false });

    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { stepBy(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { stepBy(-1); e.preventDefault(); }
    });
    $('#lookPrev').addEventListener('click', function () { stepBy(-1); });
    $('#lookNext').addEventListener('click', function () { stepBy(1); });

    $('#lookAdd').addEventListener('click', function () {
      var l = looks[cur];
      NV.bag.addMany(l.pieces.map(function (p) {
        return { name: p[1], price: Math.round(p[2] * 0.9), note: l.name + ' look \u00B7 bundle price' };
      }), 'The ' + l.name + ' look is in your bag, all ' + l.pieces.length + ' pieces');
    });

    function relayout() { measure(); memo.forEach(function (m) { m.tf = null; }); render(); }
    if (window.ResizeObserver) new ResizeObserver(relayout).observe(track);
    else window.addEventListener('resize', relayout);
    measure(); render(); paint(); want = cur;
  }

  /* ========================================================== PICK A SILK */
  function initSilk() {
    var fan = $('#silkFan'), items = D.silks, mid = (items.length - 1) / 2;
    var hover = window.matchMedia('(hover: hover)').matches;

    items.forEach(function (s, i) {
      var o = i - mid;
      var card = document.createElement('article');
      card.className = 'silk__card';
      card.style.setProperty('--o', o);
      card.style.setProperty('--card', s.card);
      card.style.setProperty('--ink', s.ink);
      card.style.zIndex = String(20 - Math.abs(Math.round(o)));
      card.style.animationDelay = (Math.abs(o) * 0.09).toFixed(2) + 's';
      var key = 'silk:' + s.title;
      card.innerHTML =
        '<div class="silk__tilt">' +
        '<h3 class="silk__title">' + esc(s.title).replace(' ', '<br>') + '</h3>' +
        '<div class="silk__model"><img alt="' + esc(s.title) + ' saree" draggable="false"></div>' +
        '<span class="silk__price">' + NV.rupee(s.price) + '</span>' +
        '<button type="button" class="silk__heart" data-wish="' + esc(key) + '" data-name="' + esc(s.title) + '" data-price="' + s.price + '" aria-label="Save ' + esc(s.title) + '" aria-pressed="false">' + A.icon('heart') + '</button>' +
        '<button type="button" class="silk__plus" data-bag data-name="' + esc(s.title) + '" data-price="' + s.price + '" aria-label="Add ' + esc(s.title) + ' to bag">' + A.icon('plus') + '</button>' +
        '</div>';
      fan.appendChild(card);

      var tilt = card.firstChild, model = $('.silk__model', card);

      if (hover && !NV.reduced) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          card.classList.add('is-live');
          tilt.style.setProperty('--ry', (x * 20).toFixed(2) + 'deg');
          tilt.style.setProperty('--rx', (-y * 15).toFixed(2) + 'deg');
          tilt.style.setProperty('--px', x.toFixed(3));
          tilt.style.setProperty('--py', y.toFixed(3));
        });
        card.addEventListener('pointerenter', function () { card.style.zIndex = '40'; });
      }
      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-live', 'is-press');
        ['--ry', '--rx', '--px', '--py'].forEach(function (v) { tilt.style.removeProperty(v); });
        card.style.zIndex = String(20 - Math.abs(Math.round(o)));
      });
      card.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        card.classList.add('is-press');
      });
      card.addEventListener('pointerup', function () { card.classList.remove('is-press'); });
      card.addEventListener('click', function (e) {
        if (e.target.closest('button')) return;
        model.classList.remove('is-poke'); void model.offsetWidth; model.classList.add('is-poke');
      });
    });

    NV.whenNear(fan, function () {
      $$('.silk__card', fan).forEach(function (card, i) {
        var s = items[i], img = $('img', card), src = NV.img(s.photo, 640);
        if (s.file) { img.src = s.file; img.dataset.ready = '1'; img.dataset.cropped = '1'; }
        else if (s.cut === false) { img.src = src; img.dataset.ready = '1'; img.dataset.cropped = '1'; }
        else window.NVCutout.apply(img, src, s.cut || {});
      });
    });
    NV.watch(fan, function (on) { if (on) fan.classList.add('is-in'); });
    NV.syncHearts();
  }

  /* ============================================================= THE RACK */
  function initRack() {
    var section = $('#rack'), rail = $('#rackRail'), wrap = $('#rackItems'), chips = $('#rackChips');
    var label = $('#rackLabel'), detail = $('#rackDetail'), heroEl = $('#rackHero'), floor = $('#rackFloor');
    var pieces = D.rack, filter = D.rackStart || 'all';
    var els = [], lastX = [], vis = [], hot = -1, sel = -1, view = 'front', size = null;

    function inFilter(p, f) { return f === 'all' || p.kind === f || (p.tags || []).indexOf(f) >= 0; }
    function full(p) { return D.brand.short + ' ' + p.name; }

    chips.innerHTML = D.rackFilters.map(function (f) {
      var c = pieces.filter(function (p) { return inFilter(p, f.id); }).length;
      return '<button type="button" class="chip" role="tab" data-f="' + f.id + '">' + esc(f.label) + '<i>' + c + '</i></button>';
    }).join('');

    pieces.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'rack__item is-off';
      b.setAttribute('aria-label', full(p) + ', ' + NV.rupee(p.price));
      b.innerHTML = '<span class="rack__swing">' + A.piece(p, 'front') + '</span>';
      wrap.appendChild(b); els.push(b);
      b.addEventListener('pointerenter', function () { setHot(i); });
      b.addEventListener('pointerleave', function () { setHot(-1); });
      b.addEventListener('focus', function () { setHot(i); });
      b.addEventListener('blur', function () { setHot(-1); });
      b.addEventListener('click', function () { open(i); });
    });

    function setHot(i) {
      if (sel >= 0) return;
      hot = i;
      label.innerHTML = i < 0 ? '&nbsp;' : esc(full(pieces[i])) + ' &nbsp;\u00B7&nbsp; ' + NV.rupee(pieces[i].price) + '.00';
      layout();
    }

    function layout() {
      var W = rail.clientWidth, k = vis.length;
      var iw = clamp(Math.min(W * 0.175, rail.clientHeight * 0.5), 100, 230);
      var gap = k > 1 ? Math.min(iw * 0.62, (W - iw) / (k - 1)) : 0;
      var x0 = (W - (gap * (k - 1) + iw)) / 2;
      var hj = vis.indexOf(hot);
      els.forEach(function (el, i) {
        var j = vis.indexOf(i);
        el.style.width = iw.toFixed(1) + 'px';
        if (j < 0) {
          var from = lastX[i] === undefined ? W / 2 : lastX[i];
          var out = from < W / 2 ? -iw * 1.3 : W + iw * 0.3;
          el.classList.add('is-off'); el.classList.remove('is-hot');
          el.tabIndex = -1;
          el.style.transform = 'translate(' + out.toFixed(1) + 'px,-30px) scale(.8)';
          return;
        }
        var x = x0 + j * gap;
        if (hj >= 0 && j !== hj) {
          var d = j - hj;
          x += (d > 0 ? 1 : -1) * iw * 0.5 / (1 + (Math.abs(d) - 1) * 0.75);
        }
        lastX[i] = x;
        el.classList.remove('is-off');
        el.classList.toggle('is-hot', i === hot);
        el.tabIndex = 0;
        el.style.zIndex = String(i === hot ? 80 : 10 + j);
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,0)';
      });
    }

    function setFilter(f) {
      filter = f; hot = -1;
      vis = [];
      pieces.forEach(function (p, i) { if (inFilter(p, f)) vis.push(i); });
      $$('.chip', chips).forEach(function (c) {
        var on = c.getAttribute('data-f') === f;
        c.classList.toggle('is-on', on); c.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      $('#rackCount').textContent = 'Explore the collection \u00B7 ' + vis.length + ' pieces';
      label.innerHTML = '&nbsp;';
      layout();
      vis.forEach(function (i, j) {
        var el = els[i];
        el.classList.remove('is-sway');
        setTimeout(function () { void el.offsetWidth; el.classList.add('is-sway'); }, 120 + j * 40);
      });
    }
    chips.addEventListener('click', function (e) {
      var c = e.target.closest('.chip');
      if (c) setFilter(c.getAttribute('data-f'));
    });

    /* ---- detail: lift one hanger off the rail ---- */
    function paintDetail() {
      var p = pieces[sel];
      heroEl.innerHTML = A.piece(p, view);
      $('#rackName').textContent = full(p);
      $('#rackPrice').textContent = NV.rupee(p.price) + '.00';
      $$('.seg button', detail).forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-view') === view); });
      $$('#rackSizes button').forEach(function (b) { b.classList.toggle('is-on', Number(b.textContent) === size); });
      var add = $('#rackAdd');
      add.disabled = !size;
      add.textContent = size ? 'Add to bag' : 'Select a size';
      var w = $('#rackWish');
      w.setAttribute('data-wish', 'rack:' + p.name);
      w.setAttribute('data-name', full(p));
      w.setAttribute('data-price', p.price);
      NV.syncHearts();
      els.forEach(function (el, i) { el.classList.toggle('is-lifted', i === sel); });
    }

    function open(i) {
      var first = els[i].querySelector('svg').getBoundingClientRect();
      sel = i; view = 'front'; size = null; hot = -1;
      els.forEach(function (el) { el.classList.remove('is-hot'); });
      detail.style.setProperty('--rise', Math.max(0, floor.offsetTop - 20) + 'px');
      section.classList.add('is-detail');
      detail.hidden = false;
      layout();
      paintDetail();
      var lastR = heroEl.getBoundingClientRect();
      if (!NV.reduced && lastR.width) {
        heroEl.animate([
          { transform: 'translate(' + (first.left - lastR.left) + 'px,' + (first.top - lastR.top) + 'px) scale(' + (first.width / lastR.width) + ',' + (first.height / lastR.height) + ')' },
          { transform: 'none' }
        ], { duration: 820, easing: EASE });
      }
      $('#rackClose').focus({ preventScroll: true });
      /* bring the whole lifted piece on screen */
      var top = detail.getBoundingClientRect().top;
      if (top < 78 || top > window.innerHeight * 0.3) {
        window.scrollTo({ top: window.scrollY + top - 78, behavior: NV.reduced ? 'auto' : 'smooth' });
      }
    }
    function close() {
      if (sel < 0) return;
      var back = els[sel];
      sel = -1;
      section.classList.remove('is-detail');
      detail.hidden = true;
      els.forEach(function (el) { el.classList.remove('is-lifted'); });
      layout();
      if (back) back.focus({ preventScroll: true });
    }
    function move(d) {
      var j = vis.indexOf(sel);
      if (j < 0) return;
      sel = vis[(j + d + vis.length) % vis.length];
      view = 'front'; size = null;
      paintDetail();
      if (!NV.reduced) {
        heroEl.animate([
          { transform: 'translateX(' + (d * 70) + 'px) rotate(' + (d * 5) + 'deg)', opacity: 0 },
          { transform: 'none', opacity: 1 }
        ], { duration: 520, easing: EASE });
      }
    }

    $('#rackSizes').innerHTML = D.sizes.map(function (s) { return '<button type="button">' + s + '</button>'; }).join('');
    $('#rackSizes').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      size = Number(b.textContent); paintDetail();
    });
    $$('.seg button', detail).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-view');
        if (v === view) return;
        view = v;
        if (NV.reduced) { paintDetail(); return; }
        heroEl.classList.add('is-turn');
        setTimeout(function () {
          paintDetail();
          requestAnimationFrame(function () { requestAnimationFrame(function () { heroEl.classList.remove('is-turn'); }); });
        }, 300);
      });
    });
    $('#rackAdd').addEventListener('click', function () {
      if (!size) return;
      NV.bag.add({ name: full(pieces[sel]), price: pieces[sel].price, note: 'Size ' + size });
    });
    $('#rackAsk').addEventListener('click', function () {
      var p = pieces[sel];
      NV.book.ask(full(p) + ', ' + NV.rupee(p.price) + (size ? ', size ' + size : ''));
    });
    $('#rackClose').addEventListener('click', close);
    $('#rackPrev').addEventListener('click', function () { move(-1); });
    $('#rackNext').addEventListener('click', function () { move(1); });
    detail.addEventListener('click', function (e) { if (e.target === detail) close(); });
    document.addEventListener('keydown', function (e) {
      if (sel < 0) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'ArrowRight') move(1);
    });

    window.addEventListener('resize', layout);
    setFilter(filter);
  }

  /* ============================================================ MUSE FILM */
  function initFilm() {
    var f = D.film, screen = $('#filmScreen'), section = $('#muse');
    function column(el, ids) {
      var one = ids.map(function (id) { return '<img src="' + NV.img(id, 520, 700) + '" alt="" loading="lazy">'; }).join('');
      el.innerHTML = '<div class="film__run">' + one + one + '</div>';
    }
    column($('#filmLeft'), f.left);
    column($('#filmRight'), f.right);

    var video = null, timer = null, at = 0, slides = [];
    if (f.video) {
      video = document.createElement('video');
      video.src = f.video; video.muted = true; video.loop = true; video.autoplay = true; video.playsInline = true;
      video.setAttribute('playsinline', '');
      screen.appendChild(video);
    } else {
      screen.innerHTML = f.frames.map(function (id, i) {
        return '<div class="film__slide' + (i ? '' : ' is-on') + '"><i style="background-image:url(' + NV.img(id, 1500, 900) + ')"></i></div>';
      }).join('');
      slides = $$('.film__slide', screen);
    }
    function next() {
      slides[at].classList.remove('is-on');
      at = (at + 1) % slides.length;
      slides[at].classList.add('is-on');
    }
    NV.watch(section, function (on) {
      if (video) { if (on) { var p = video.play(); if (p && p.catch) p.catch(function () {}); } else video.pause(); return; }
      clearInterval(timer);
      if (on && slides.length > 1 && !NV.reduced) timer = setInterval(next, 4800);
      if (!on && soundOn) setSound(false);
    });

    var btn = $('#filmSound'), soundOn = false;
    function setSound(on) {
      if (video) { video.muted = !on; soundOn = on; }
      else soundOn = NV.audio.set(on);
      btn.classList.toggle('is-on', soundOn);
      btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      $('#filmSoundText').textContent = soundOn ? 'Sound on' : 'Sound off';
    }
    btn.addEventListener('click', function () { setSound(!soundOn); });
  }

  /* =========================================================== MUSE REELS */
  function initReels() {
    var section = $('#reels'), arc = $('#reelArc'), reels = D.reels, R = reels.length;
    var copies = 3, N = R * copies, centre = R + clamp(D.reelStart || 0, 0, R - 1);
    var cards = [], last = [], paused = false;

    var X = [0, 0.138, 0.258, 0.354, 0.428, 0.482, 0.52, 0.55];
    var S = [1, 0.93, 0.72, 0.5, 0.34, 0.24, 0.16, 0.1];
    var ROT = [0, 7, 15, 24, 32, 38, 42, 44];

    function secs(t) { var p = String(t).split(':'); return Number(p[0]) * 60 + Number(p[1]); }
    function inner(r) {
      return '<img src="' + NV.img(r.photo, 560, 990) + '" alt="" loading="lazy" draggable="false">' +
        '<span class="reel__top"><span class="reel__pill"><span class="dot"></span>REEL ' + esc(r.no) + '</span><span class="reel__pill">' + esc(r.time) + '</span></span>' +
        '<span class="reel__play">' + A.icon('play') + '</span>' +
        '<span class="reel__text"><span class="reel__fabric">' + esc(r.fabric) + '</span><span class="reel__title">' + esc(r.title) + '</span><span class="reel__place">' + esc(r.place) + '</span></span>' +
        '<span class="reel__bar"><i></i></span>';
    }

    for (var k = 0; k < N; k++) {
      (function (k) {
        var r = reels[k % R];
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'reel';
        b.style.setProperty('--dur', clamp(secs(r.time) * 0.42, 5.5, 10).toFixed(1) + 's');
        b.innerHTML = inner(r);
        arc.appendChild(b); cards.push(b);
        b.addEventListener('click', function () {
          if (swiped()) return;
          if (k === centre) openViewer(r); else go(k);
        });
        $('.reel__bar i', b).addEventListener('animationend', function () {
          if (k === centre && !paused && viewer.hidden) go(centre + 1);
        });
      })(k);
    }

    function layout() {
      var W = arc.clientWidth;
      var spread = W < 760 ? 2.5 : 1;
      cards.forEach(function (c, k) {
        var off = ring(k - centre, N), a = Math.abs(off), sg = off < 0 ? -1 : 1;
        hop(c, last[k], off); last[k] = off;
        var x = sg * lerpTable(a, X) * W * spread, s = lerpTable(a, S), rot = sg * lerpTable(a, ROT);
        c.style.transform = 'translateX(' + x.toFixed(1) + 'px) scale(' + s.toFixed(3) + ') rotateY(' + rot.toFixed(1) + 'deg)';
        c.style.opacity = a > 6 ? '0' : a > 5 ? '0.5' : '1';
        c.style.zIndex = String(30 - a);
        c.classList.toggle('is-centre', off === 0);
        c.tabIndex = a <= 2 ? 0 : -1;
        var r = reels[k % R];
        c.setAttribute('aria-label', (off === 0 ? 'Play reel ' : 'Show reel ') + r.no + ', ' + r.title);
      });
    }
    function go(k) {
      centre = ((k % N) + N) % N;
      layout();
    }

    var swiped = swipe(arc, function (d) { go(centre + d); });
    $('#reelPrev').addEventListener('click', function () { go(centre - 1); });
    $('#reelNext').addEventListener('click', function () { go(centre + 1); });
    var pauseBtn = $('#reelPause');
    pauseBtn.addEventListener('click', function () {
      paused = !paused;
      section.classList.toggle('is-paused', paused);
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', paused ? 'Play reels' : 'Pause reels');
      pauseBtn.innerHTML = '<span data-icon="' + (paused ? 'play' : 'pause') + '">' + A.icon(paused ? 'play' : 'pause') + '</span>';
    });
    NV.watch(arc, function (on) { section.classList.toggle('is-away', !on); });

    /* full-screen viewer */
    var viewer = $('#viewer'), box = $('#viewerReel'), hadSound = false;
    function openViewer(r) {
      box.style.setProperty('--dur', Math.max(8, secs(r.time)) + 's');
      box.innerHTML = inner(r).replace(/w=560&h=990/, 'w=1080&h=1920');
      viewer.hidden = false;
      section.classList.add('is-away');
      hadSound = NV.audio.isOn();
      NV.audio.set(true);
      $('#viewerClose').focus();
      $('.reel__bar i', box).addEventListener('animationend', closeViewer);
    }
    function closeViewer() {
      if (viewer.hidden) return;
      viewer.hidden = true; box.innerHTML = '';
      section.classList.remove('is-away');
      if (!hadSound) NV.audio.set(false);
      if (cards[centre]) cards[centre].focus({ preventScroll: true });
    }
    $('#viewerClose').addEventListener('click', closeViewer);
    viewer.addEventListener('click', function (e) { if (e.target === viewer) closeViewer(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeViewer(); });

    window.addEventListener('resize', layout);
    layout();
  }

  /* =============================================================== BRIDAL */
  function initBridal() {
    var arc = $('#bridalArc'), info = $('.bridal__info'), items = D.bridal, N = items.length;
    var centre = clamp(D.bridalStart || 0, 0, N - 1), cards = [], last = [];

    var X = [0, 0.153, 0.293, 0.418, 0.5];
    var Y = [0, 0.05, 0.07, 0.035, 0];
    var S = [1, 0.78, 0.66, 0.55, 0.45];
    var ROT = [0, 8.5, 17, 25, 30];
    var FADE = [0, 0.16, 0.36, 0.54, 0.7];

    items.forEach(function (it, k) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'bride';
      b.innerHTML = '<span class="bride__pic"><img src="' + NV.img(it.photo, 760, 1020) + '" alt="" loading="lazy" draggable="false"></span>' +
        (it.off ? '<span class="bride__tag">\u2212' + it.off + '%</span>' : '');
      arc.appendChild(b); cards.push(b);
      b.addEventListener('click', function () { if (!swiped() && k !== centre) go(k); });
    });

    function layout() {
      var W = arc.clientWidth, H = arc.clientHeight;
      var spread = W < 560 ? 3.1 : W < 900 ? 1.5 : 1;
      cards.forEach(function (c, k) {
        var off = ring(k - centre, N), a = Math.abs(off), sg = off < 0 ? -1 : 1;
        hop(c, last[k], off); last[k] = off;
        var x = sg * lerpTable(a, X) * W * spread, y = lerpTable(a, Y) * H;
        c.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + (sg * lerpTable(a, ROT)).toFixed(1) + 'deg) scale(' + lerpTable(a, S).toFixed(3) + ')';
        c.style.setProperty('--fade', lerpTable(a, FADE).toFixed(2));
        c.style.zIndex = String(20 - a);
        c.classList.toggle('is-centre', off === 0);
        c.tabIndex = off === 0 ? -1 : 0;
        c.setAttribute('aria-label', 'Show ' + items[k].name);
      });
    }
    function paint() {
      var it = items[centre];
      $('#bridalName').textContent = it.name;
      $('#bridalNote').textContent = it.note;
      $('#bridalPrice').textContent = NV.rupee(it.price);
      var w = $('#bridalWish');
      w.setAttribute('data-wish', 'bridal:' + it.name);
      w.setAttribute('data-name', it.name);
      w.setAttribute('data-price', it.price);
      NV.syncHearts();
      info.classList.remove('is-swap'); void info.offsetWidth; info.classList.add('is-swap');
    }
    function go(k) { centre = ((k % N) + N) % N; layout(); paint(); }

    var swiped = swipe(arc, function (d) { go(centre + d); });
    $('#bridalPrev').addEventListener('click', function () { go(centre - 1); });
    $('#bridalNext').addEventListener('click', function () { go(centre + 1); });
    $('#bridalAdd').addEventListener('click', function () {
      var it = items[centre];
      NV.bag.add({ name: it.name, price: it.price, note: it.note });
    });
    arc.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') go(centre + 1);
      if (e.key === 'ArrowLeft') go(centre - 1);
    });

    window.addEventListener('resize', layout);
    layout(); paint();
  }

  /* ============================================================ THE WEAVE */
  function initWeave() {
    var w = D.weave;
    $('#weaveSteps').innerHTML = w.steps.map(function (s, i) {
      return '<li><i>0' + (i + 1) + '</i><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>';
    }).join('');
    $('#weavePic').style.backgroundImage = 'url(' + NV.img(w.photo, 840, 1200) + ')';
    $('.jharokha--weave').insertAdjacentHTML('beforeend', A.archFrame('cusp') + A.archFrame('cusp', 'arch-frame--inner'));
  }

  /* ============================================================== REVEALS */
  function initReveals() {
    var els = $$('.section__head, .rack__head, .bridal__head, .film__centre, .weave__copy, .weave__pic, .moods__row, .look__head');
    if (NV.reduced || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  [initMoods, initLook, initSilk, initRack, initFilm, initReels, initBridal, initWeave, initReveals].forEach(function (fn) {
    try { fn(); } catch (e) { if (window.console) console.error('Namma Vastrika: ' + fn.name + ' failed', e); }
  });
  NV.paintIcons(document);
  NV.syncHearts();
})();
