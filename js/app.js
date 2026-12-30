/* Namma Vastrika — the shell of the page:
   icons, bag and wishlist, nav, ticker, the landing section, ambient sound. */
(function () {
  'use strict';

  var NV = window.NV, D = NV.data, A = NV.art;

  var $ = NV.$ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = NV.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  NV.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  NV.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* run fn once, shortly before el scrolls into view */
  NV.whenNear = function (el, fn, margin) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, { rootMargin: margin || '700px 0px' });
    io.observe(el);
  };
  /* call fn(true/false) as el enters and leaves the screen */
  NV.watch = function (el, fn) {
    if (!('IntersectionObserver' in window)) { fn(true); return; }
    new IntersectionObserver(function (es) { fn(es[es.length - 1].isIntersecting); }, { threshold: 0.12 }).observe(el);
  };

  /* ------------------------------------------------------------------ icons */
  NV.paintIcons = function (root) {
    $$('[data-icon]', root).forEach(function (el) {
      if (!el.firstChild) el.innerHTML = A.icon(el.getAttribute('data-icon'));
    });
  };
  NV.paintIcons(document);

  /* ------------------------------------------------------------------ toast */
  var toastEl = $('#toast'), toastTimer;
  NV.toast = function (msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  };

  /* ------------------------------------------------------- bag and wishlist */
  var bag = [], wish = {};
  try {
    bag = JSON.parse(localStorage.getItem('nv-bag') || '[]');
    wish = JSON.parse(localStorage.getItem('nv-wish') || '{}');
  } catch (e) { bag = []; wish = {}; }
  function save() {
    try {
      localStorage.setItem('nv-bag', JSON.stringify(bag));
      localStorage.setItem('nv-wish', JSON.stringify(wish));
    } catch (e) { /* private mode: keep it in memory */ }
  }

  function paintCounts() {
    var counts = { bag: bag.length, wish: Object.keys(wish).length };
    $$('[data-count]').forEach(function (el) {
      var v = counts[el.getAttribute('data-count')];
      el.textContent = v;
      el.hidden = !v;
    });
  }
  NV.syncHearts = function () {
    $$('[data-wish]').forEach(function (el) {
      el.setAttribute('aria-pressed', wish[el.getAttribute('data-wish')] ? 'true' : 'false');
    });
  };

  NV.bag = {
    add: function (item, quiet) {
      bag.push({ name: item.name, price: Number(item.price), note: item.note || '' });
      save(); paintCounts();
      if (!quiet) NV.toast(item.name + ' is in your bag');
    },
    addMany: function (items, msg) {
      items.forEach(function (i) { bag.push({ name: i.name, price: Number(i.price), note: i.note || '' }); });
      save(); paintCounts(); NV.toast(msg);
    },
    items: function () { return bag.slice(); }
  };
  NV.wish = {
    has: function (key) { return !!wish[key]; },
    items: function () { return Object.keys(wish).map(function (k) { return wish[k]; }); },
    toggle: function (key, item) {
      if (wish[key]) delete wish[key]; else wish[key] = { name: item.name, price: Number(item.price) };
      save(); paintCounts(); NV.syncHearts();
      NV.toast(item.name + (wish[key] ? ' saved to your wishlist' : ' removed from your wishlist'));
      return !!wish[key];
    }
  };

  /* any element with data-wish / data-bag works without more wiring */
  document.addEventListener('click', function (e) {
    var w = e.target.closest('[data-wish]');
    if (w) {
      NV.wish.toggle(w.getAttribute('data-wish'), { name: w.getAttribute('data-name'), price: w.getAttribute('data-price') });
      return;
    }
    var b = e.target.closest('[data-bag]');
    if (b) {
      NV.bag.add({ name: b.getAttribute('data-name'), price: b.getAttribute('data-price'), note: b.getAttribute('data-note') || '' });
      b.classList.add('is-done');
      setTimeout(function () { b.classList.remove('is-done'); }, 900);
    }
  });

  /* ----------------------------------------------------------------- drawer */
  var drawer = $('#drawer'), drawerList = $('#drawerList'), drawerFoot = $('#drawerFoot'), drawerKind = 'bag', lastFocus;

  function paintDrawer() {
    var isBag = drawerKind === 'bag';
    $('#drawerTitle').textContent = isBag ? 'Your bag' : 'Your wishlist';
    var rows = isBag
      ? bag.map(function (it, i) { return { key: i, name: it.name, price: it.price, note: it.note }; })
      : Object.keys(wish).map(function (k) { return { key: k, name: wish[k].name, price: wish[k].price, note: '' }; });

    drawerList.innerHTML = rows.length ? rows.map(function (r) {
      return '<li><span>' + NV.esc(r.name) + (r.note ? '<small>' + NV.esc(r.note) + '</small>' : '') + '</span>' +
        '<b>' + NV.rupee(r.price) + '</b>' +
        '<button type="button" data-remove="' + NV.esc(r.key) + '" aria-label="Remove ' + NV.esc(r.name) + '">Remove</button></li>';
    }).join('') : '<li class="drawer__empty" style="display:block">' +
      (isBag ? 'Your bag is empty. Pick a silk to begin.' : 'Nothing saved yet. Tap a heart to keep a piece here.') + '</li>';

    if (isBag && rows.length) {
      var total = bag.reduce(function (s, it) { return s + it.price; }, 0);
      drawerFoot.innerHTML = '<p class="drawer__total"><span>' + rows.length + (rows.length === 1 ? ' piece' : ' pieces') + '</span><b>' + NV.rupee(total) + '</b></p>' +
        '<button class="btn btn--deep btn--plain book__send" type="button" data-book="order">' + A.icon('whatsapp') + '<span>Book on WhatsApp</span></button>' +
        '<small>We confirm stock, delivery and payment with you on WhatsApp. No payment is taken on this site.</small>';
      drawerFoot.hidden = false;
    } else if (!isBag && rows.length) {
      drawerFoot.innerHTML = '<button class="btn btn--deep btn--plain book__send" type="button" data-book="visit">' + A.icon('whatsapp') + '<span>Book a visit to see these</span></button>' +
        '<small>Choose a day and we keep your saved pieces ready at the store.</small>';
      drawerFoot.hidden = false;
    } else {
      drawerFoot.innerHTML = '';
      drawerFoot.hidden = true;
    }
  }
  function openDrawer(kind) {
    drawerKind = kind; lastFocus = document.activeElement;
    paintDrawer(); drawer.hidden = false;
    var c = $('[data-close]', $('.drawer__head', drawer)); if (c) c.focus();
  }
  /* quiet: something else is taking the drawer's place, so hand back the
     element that opened it instead of focusing it */
  function closeDrawer(quiet) {
    if (drawer.hidden) return null;
    drawer.hidden = true;
    if (quiet !== true && lastFocus && lastFocus.focus) lastFocus.focus();
    return lastFocus;
  }
  NV.drawer = { open: openDrawer, close: closeDrawer };

  $$('[data-drawer]').forEach(function (b) {
    b.addEventListener('click', function () { openDrawer(b.getAttribute('data-drawer')); });
  });
  drawer.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { closeDrawer(); return; }
    if (e.target.closest('[data-book]')) return;                    // book.js takes it from here
    var r = e.target.closest('[data-remove]');
    if (r) {
      var k = r.getAttribute('data-remove');
      if (drawerKind === 'bag') bag.splice(Number(k), 1); else delete wish[k];
      save(); paintCounts(); NV.syncHearts(); paintDrawer();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
  });

  /* -------------------------------------------------------------------- nav */
  var nav = $('#nav'), links = $('#navLinks'), menu = $('#navMenu');
  function onScroll() { nav.classList.toggle('is-stuck', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  menu.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) { links.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); }
  });

  var alias = { moods: 'home', reels: 'muse' };
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = alias[e.target.id] || e.target.id;
        $$('a', links).forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-45% 0px -54% 0px' });
    $$('main > section').forEach(function (s) { spy.observe(s); });
  }

  /* ----------------------------------------------------------------- ticker */
  (function () {
    var one = D.ticker.map(function (t) {
      return '<span class="ticker__item"><i>\u25C6</i><b>' + NV.esc(t[0]) + '</b>' + NV.esc(t[1]) + '</span>';
    }).join('');
    $('#tickerRun').innerHTML = one + one + one + one;
  })();

  /* ---------------------------------------------------------------- landing */
  (function () {
    var h = D.hero;
    $('#heroSilk').style.backgroundImage = 'url(' + NV.img(h.silk, 1600) + ')';
    [['#heroMain', h.main, 900, 1500], ['#heroLeft', h.left, 620, 940], ['#heroRight', h.right, 620, 940]].forEach(function (p) {
      $(p[0]).style.backgroundImage = 'url(' + NV.img(p[1], p[2], p[3]) + ')';
    });
    $$('.hero .jharokha').forEach(function (j) {
      j.insertAdjacentHTML('beforeend', A.archFrame('cusp') + A.archFrame('cusp', 'arch-frame--inner'));
    });
    $('.jharokha--main').insertAdjacentHTML('beforeend', A.FINIAL);

    var pick = D.rack.filter(function (p) { return p.name === 'Temple Gold Brocade'; })[0] || D.rack[0];
    $('#heroChipPic').innerHTML = A.piece(pick, 'front');
    $('#heroChipName').textContent = pick.name;
    $('#heroChipPrice').textContent = NV.rupee(pick.price);

    /* the arches lean a little toward the pointer */
    var hero = $('#home'), stage = $('.hero__stage'), depth = [['.jharokha--main', 1], ['.jharokha--left', 1.9], ['.jharokha--right', -1.6]];
    if (!NV.reduced && window.matchMedia('(hover: hover)').matches) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        depth.forEach(function (d) {
          $(d[0], stage).style.transform = 'translate3d(' + (x * 16 * d[1]).toFixed(1) + 'px,' + (y * 12 * Math.abs(d[1])).toFixed(1) + 'px,0) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 4).toFixed(2) + 'deg)';
        });
      });
      hero.addEventListener('pointerleave', function () {
        depth.forEach(function (d) { $(d[0], stage).style.transform = ''; });
      });
    }
  })();

  /* ------------------------------------------------------------------ sound
     A soft drone made in the browser, so the "Sound" switches work without an
     audio file. Replace with your own track by pointing data.film.video at a film. */
  NV.audio = (function () {
    var ctx, master, on = false;
    function build() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 850;
      master.connect(lp); lp.connect(ctx.destination);
      [[138.59, 0.5, 'sine'], [207.65, 0.3, 'triangle'], [277.18, 0.24, 'sine'], [415.3, 0.07, 'sine']].forEach(function (v, i) {
        var o = ctx.createOscillator(); o.type = v[2]; o.frequency.value = v[0];
        var g = ctx.createGain(); g.gain.value = v[1];
        var lfo = ctx.createOscillator(); lfo.frequency.value = 0.06 + i * 0.045;
        var depth = ctx.createGain(); depth.gain.value = v[1] * 0.55;
        lfo.connect(depth); depth.connect(g.gain);
        o.connect(g); g.connect(master);
        o.start(); lfo.start();
      });
      return true;
    }
    function ramp(to, secs) {
      var t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(to, t + secs);
    }
    return {
      set: function (want) {
        if (want) {
          if (!ctx && !build()) return false;
          if (ctx.state === 'suspended') ctx.resume();
          ramp(0.15, 1.4); on = true;
        } else if (ctx) {
          ramp(0, 0.5); on = false;
        }
        return on;
      },
      isOn: function () { return on; }
    };
  })();

  /* ----------------------------------------------------------------- footer */
  (function () {
    var s = D.store;
    $('#storeAddress').innerHTML = s.address.map(NV.esc).join('<br>');
    $('#storeHours').textContent = s.hours;
    $('#storeContact').innerHTML = '<a href="tel:' + NV.esc(s.phone.replace(/[^\d+]/g, '')) + '">' + NV.esc(s.phone) + '</a><br>' +
      '<a href="mailto:' + NV.esc(s.email) + '">' + NV.esc(s.email) + '</a>';
    $('#year').textContent = new Date().getFullYear();
  })();

  paintCounts();
})();
