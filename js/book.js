/* Namma Vastrika — booking on WhatsApp.

   Nothing is sent from this page. Each button writes a message and opens
   WhatsApp with it ready, so the customer presses send there and the shop
   answers in the same chat. The shop's number is store.whatsapp in data.js.

   Three ways in:
     - the bag             "Book on WhatsApp"      -> the pieces, total and delivery
     - a store visit       "Book a visit"          -> day, time and occasion
     - one piece on a rail "Check availability"    -> a one-line question, no form */
(function () {
  'use strict';

  var NV = window.NV, D = NV.data, $ = NV.$, $$ = NV.$$;
  var S = D.store, B = D.booking;

  /* wa.me takes the number as digits only, country code first. With no number
     set, WhatsApp opens and asks the sender which chat to use, so nothing can
     reach a stranger by mistake while the site is still being set up. */
  var number = String(S.whatsapp || '').replace(/\D/g, '');
  if (number.length < 8) {
    number = '';
    if (window.console) console.info('Namma Vastrika: set store.whatsapp in js/data.js so bookings reach your number.');
  }

  function open(lines) {
    var url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(lines.join('\n'));
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (e) { /* cross-origin: nothing to do */ } }
    else window.location.href = url;            // pop-up blocked: go there in this tab
  }

  var hello = 'Namaste ' + D.brand.name + ',';

  /* --------------------------------------------------------------- pricing */
  function totals(items, deliver) {
    var pieces = items.reduce(function (s, it) { return s + it.price; }, 0);
    var delivery = !deliver || pieces >= B.freeDeliveryFrom ? 0 : B.delivery;
    return { pieces: pieces, delivery: delivery, total: pieces + delivery };
  }

  /* ---------------------------------------------------------------- dates */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function fromIso(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
    if (!m) return null;
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return d.getMonth() === Number(m[2]) - 1 ? d : null;       // rejects 31 February and the like
  }
  function longDate(d) {
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  /* --------------------------------------------------------------- the sheet */
  var sheet = $('#book'), form = $('#bookForm'), sum = $('#bookSum'), err = $('#bookErr');
  var f = {
    name: $('#bookName'), place: $('#bookPlace'), day: $('#bookDay'), slot: $('#bookSlot'),
    occasion: $('#bookFor'), saved: $('#bookSaved'), note: $('#bookNote')
  };
  var mode = 'visit', lastFocus;

  f.slot.innerHTML = B.slots.map(function (s) { return '<option>' + NV.esc(s) + '</option>'; }).join('');
  f.occasion.innerHTML = B.occasions.map(function (s) { return '<option>' + NV.esc(s) + '</option>'; }).join('');

  function deliver() { return form.elements.how.value === 'deliver'; }

  function paintSum() {
    if (mode === 'order') {
      var items = NV.bag.items(), t = totals(items, deliver());
      sum.innerHTML = '<ol>' + items.map(function (it) {
        return '<li><span>' + NV.esc(it.name) + (it.note ? '<small>' + NV.esc(it.note) + '</small>' : '') + '</span><b>' + NV.rupee(it.price) + '</b></li>';
      }).join('') + '</ol>' +
        '<p><span>' + items.length + (items.length === 1 ? ' piece' : ' pieces') + '</span><span>' + NV.rupee(t.pieces) + '</span></p>' +
        (deliver()
          ? '<p><span>Delivery</span><span>' + (t.delivery ? NV.rupee(t.delivery) : 'Free') + '</span></p>'
          : '<p><span>Collect at the store</span><span>No charge</span></p>') +
        '<p class="is-total"><span>Total</span><b>' + NV.rupee(t.total) + '</b></p>' +
        (deliver() && t.delivery
          ? '<p class="is-hint">Delivery is free from ' + NV.rupee(B.freeDeliveryFrom) + '.</p>' : '');
    } else {
      sum.innerHTML = '<p class="is-place"><b>' + NV.esc(D.brand.name) + '</b>' +
        S.address.map(NV.esc).join('<br>') + '<span>' + NV.esc(S.hours) + '</span></p>';
    }
  }

  function paint() {
    var hasBag = NV.bag.items().length > 0, saved = NV.wish.items();
    if (mode === 'order' && !hasBag) mode = 'visit';

    $('#bookTitle').textContent = mode === 'order' ? 'Book your bag' : 'Book a store visit';
    $$('[data-mode]', form).forEach(function (b) {
      var on = b.getAttribute('data-mode') === mode;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (b.getAttribute('data-mode') === 'order') b.disabled = !hasBag;
    });
    $$('[data-for]', form).forEach(function (el) { el.hidden = el.getAttribute('data-for') !== mode; });

    $('#bookPlaceWrap').hidden = mode !== 'order' || !deliver();
    $('#bookSavedWrap').hidden = mode !== 'visit' || !saved.length;
    $('#bookSavedText').textContent = 'Keep my ' + saved.length + ' saved ' + (saved.length === 1 ? 'piece' : 'pieces') + ' ready to see';
    paintSum();
    fail('');
  }

  function fail(msg, field) {
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
    err.textContent = msg;
    err.hidden = !msg;
    if (field) { field.setAttribute('aria-invalid', 'true'); field.focus(); }
    return !msg;
  }

  function show(want) {
    mode = want === 'auto' ? (NV.bag.items().length ? 'order' : 'visit') : want;
    var opener = NV.drawer ? NV.drawer.close(true) : null;      // the bag gives way to this sheet
    if (sheet.hidden) lastFocus = opener || document.activeElement;

    var today = new Date(), tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    f.day.min = iso(today);
    if (!fromIso(f.day.value) || f.day.value < f.day.min) f.day.value = iso(tomorrow);

    paint();
    sheet.hidden = false;
    $('[data-book-close]', $('.drawer__head', sheet)).focus();
  }
  function hide() {
    if (sheet.hidden) return;
    sheet.hidden = true;
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus();
  }

  /* --------------------------------------------------------------- messages */
  function clean(v) { return String(v || '').replace(/\s+/g, ' ').trim(); }

  function orderMessage(name, place, note) {
    var items = NV.bag.items(), t = totals(items, deliver()), max = 25;
    var lines = [hello + ' I would like to book ' + (items.length === 1 ? 'this piece.' : 'these pieces.'), ''];
    items.slice(0, max).forEach(function (it, i) {
      lines.push((i + 1) + '. ' + it.name + (it.note ? ' (' + it.note + ')' : '') + ', ' + NV.rupee(it.price));
    });
    if (items.length > max) lines.push('and ' + (items.length - max) + ' more, ' + items.length + ' pieces in all');
    lines.push('');
    if (deliver()) {
      lines.push('Pieces: ' + NV.rupee(t.pieces));
      lines.push('Delivery: ' + (t.delivery ? NV.rupee(t.delivery) : 'Free'));
    }
    lines.push('*Total: ' + NV.rupee(t.total) + '*', '');
    lines.push('Name: ' + name);
    lines.push(deliver() ? 'Deliver to: ' + place : 'I will collect at the store');
    if (note) lines.push('Note: ' + note);
    lines.push('', 'Please confirm that these are available and tell me how to pay.');
    return lines;
  }

  function visitMessage(name, day, note) {
    var lines = [hello + ' I would like to book a store visit.', ''];
    lines.push('Day: ' + longDate(day));
    lines.push('Time: ' + f.slot.value);
    lines.push('Shopping for: ' + f.occasion.value);
    lines.push('Name: ' + name);
    var saved = NV.wish.items();
    if (saved.length && f.saved.checked) {
      lines.push('', 'Please keep these ready for me:');
      saved.slice(0, 25).forEach(function (it) { lines.push('- ' + it.name); });
    }
    if (note) lines.push('', 'Note: ' + note);
    lines.push('', 'Please confirm the time.');
    return lines;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = clean(f.name.value), note = clean(f.note.value);
    if (!name) { fail('Please tell us your name.', f.name); return; }

    if (mode === 'order') {
      if (!NV.bag.items().length) { fail('Your bag is empty.'); return; }
      var place = clean(f.place.value);
      if (deliver() && !place) { fail('Please add your city and PIN code, so we can check delivery.', f.place); return; }
      open(orderMessage(name, place, note));
    } else {
      var day = fromIso(f.day.value);
      if (!day) { fail('Please choose a day for your visit.', f.day); return; }
      if (f.day.value < f.day.min) { fail('That day has passed. Please choose today or later.', f.day); return; }
      open(visitMessage(name, day, note));
    }
    hide();
    f.note.value = '';                  // the name stays for a second booking, the note was for this one
    NV.toast('Your message is ready in WhatsApp');
  });

  form.addEventListener('click', function (e) {
    var m = e.target.closest('[data-mode]');
    if (m && !m.disabled) { mode = m.getAttribute('data-mode'); paint(); }
  });
  form.addEventListener('change', function (e) {
    if (e.target.name === 'how') paint();
  });
  sheet.addEventListener('click', function (e) {
    if (e.target.closest('[data-book-close]')) hide();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !sheet.hidden) hide();
  });

  /* any element with data-book="order|visit|auto" opens the sheet */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-book]');
    if (!b) return;
    e.preventDefault();
    show(b.getAttribute('data-book'));
  });

  NV.book = {
    open: show,
    close: hide,
    /* a question about one piece: straight to WhatsApp, no form */
    ask: function (what) {
      open([hello + ' is this piece available?', '', what]);
      NV.toast('Your question is ready in WhatsApp');
    }
  };
})();
