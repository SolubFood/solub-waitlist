// SolubFood — shared behaviour (index.html, kitchen.html, join.html, about.html).
// Every block checks that its elements exist, so each page only runs what it has.

/* =====================================================================
   SETTINGS — the only part to edit by hand.
   - stripeReserveLink: paste the Stripe Payment Link for the A$5 founding number
     (Stripe → Payment Links). Set its "after payment" redirect to
     https://solubfood.com/?reserved=1#waitlist so the "reserve_paid" event fires.
     While it is empty, the button says payment opens soon and nothing is charged.
   - foundingLeft / tastingsLeft: real numbers only. null shows "[X]" (sketch) until
     a live count (database) is connected. Never put an invented number here.
   ===================================================================== */
var SOLUB = {
  stripeReserveLink: '',
  foundingTotal: 100,
  foundingLeft: null,
  tastingsTotal: 20,
  tastingsLeft: null
};

// Mobile menu
(function () {
  var header = document.querySelector('.site-header');
  var btn = header && header.querySelector('.nav-toggle');
  if (!btn) return;
  function setOpen(open) {
    header.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { setOpen(!header.classList.contains('nav-open')); });
  header.querySelectorAll('.main-nav a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && header.classList.contains('nav-open')) { setOpen(false); btn.focus(); } });
})();

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var params = new URLSearchParams(window.location.search);
var footerYear = document.getElementById('footerYear');
if (footerYear) footerYear.textContent = new Date().getFullYear();

/* ---------- Hero A/B test ----------
   ?v=time → "Your memory, always in a fridge."   ?v=emotion → "Food from your country, ready in your fridge."
   The <head> script picks the version before the page paints (link > remembered > 50/50) and stores it;
   here we only read it, so every signup and event says which version the person saw. */
var heroVariant = document.documentElement.getAttribute('data-v') || 'time';

/* ---------- Events (Plausible custom events) ----------
   Queued until Plausible loads, and Plausible only loads after "Accept" in the cookie notice.
   Events: reserve_click, signup_submitted, reserve_pay_click, reserve_paid, tasting_requested,
           apply_click, apply_submitted, story_open, story_time. Every event carries the hero version. */
window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
function track(name, props) {
  props = props || {};
  props.variant = heroVariant;
  try { window.plausible(name, { props: props }); } catch (err) {}
}
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-track]');
  if (el) track(el.getAttribute('data-track'), { where: el.getAttribute('data-where') || '' });
});

(function cookieConsent() {
  var KEY = 'solub_consent';
  var banner = document.getElementById('cookieBanner');
  var acceptBtn = document.getElementById('cookieAccept');
  var declineBtn = document.getElementById('cookieDecline');
  if (!banner) return;
  function loadPlausible() {
    if (document.getElementById('plausible-script')) return;
    var s = document.createElement('script');
    s.id = 'plausible-script';
    s.defer = true;
    s.setAttribute('data-domain', 'solubfood.com');
    s.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(s);
  }
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (err) {}
  if (stored === 'accepted') loadPlausible();
  else if (stored !== 'declined') banner.hidden = false;
  acceptBtn.addEventListener('click', function () {
    try { localStorage.setItem(KEY, 'accepted'); } catch (err) {}
    banner.hidden = true;
    loadPlausible();
  });
  declineBtn.addEventListener('click', function () {
    try { localStorage.setItem(KEY, 'declined'); } catch (err) {}
    banner.hidden = true;
  });
})();

/* ---------- Where each person came from ----------
   ?ref=… (creators, QRs, each Facebook/WhatsApp group) and utm_source / utm_medium / utm_campaign,
   kept for the visit so they survive moving around the site. Filled into every form, with the hero version. */
(function captureSource() {
  ['ref', 'utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) {
    var v = params.get(k);
    try {
      if (v) sessionStorage.setItem('solub_' + k, v);
      else v = sessionStorage.getItem('solub_' + k);
    } catch (err) {}
    if (!v) return;
    document.querySelectorAll('form input[type="hidden"][name="' + k + '"]').forEach(function (input) { input.value = v.slice(0, 80); });
  });
  document.querySelectorAll('form input[type="hidden"][name="variant"]').forEach(function (input) { input.value = heroVariant; });
})();

/* ---------- Forms ----------
   Both forms post to FormSubmit (AJAX endpoint), which emails each submission to the team. */
function wireForm(formId, doneId, onDone) {
  var form = document.getElementById(formId);
  if (!form) return;
  var status = form.querySelector('[data-status]');
  var done = document.getElementById(doneId);
  var btn = form.querySelector('button[type="submit"]');
  var mailFallback = 'hello@teamsolub.com';
  function markInvalid() {
    form.querySelectorAll('input[required], textarea[required], select[required]').forEach(function (el) {
      if (el.type === 'radio') return;
      el.setAttribute('aria-invalid', el.checkValidity() ? 'false' : 'true');
    });
  }
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) e.target.setAttribute('aria-invalid', 'false');
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { markInvalid(); form.reportValidity(); return; }
    var honey = form.querySelector('.form-honey');
    if (honey && honey.value) return;
    var ts = form.querySelector('input[name="timestamp"]');
    if (ts) ts.value = new Date().toISOString();
    btn.disabled = true;
    status.className = 'form-status';
    status.textContent = 'Sending…';
    var data = new FormData(form);
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        form.hidden = true;
        if (done) { done.hidden = false; done.setAttribute('tabindex', '-1'); done.focus(); }
        if (onDone) onDone(data);
      }).catch(function () {
        btn.disabled = false;
        status.className = 'form-status error';
        status.innerHTML = 'Something went wrong. Email us at <a href="mailto:' + mailFallback + '">' + mailFallback + '</a>';
      });
  });
}
wireForm('waitlistForm', 'waitlistDone', function (data) {
  track('signup_submitted', { student_or_worker: data.get('occupation') || '', country: data.get('country') || '' });
  if (data.get('tasting')) track('tasting_requested');
});
wireForm('chefForm', 'chefDone', function () { track('apply_submitted'); });

/* ---------- Founding number: the A$5 step ----------
   After the signup, the person pays A$5 with Stripe to lock their number.
   Until SOLUB.stripeReserveLink is set, the button is disabled and says payment opens soon. */
(function reserveStep() {
  var pay = document.getElementById('reservePay');
  if (pay) {
    if (SOLUB.stripeReserveLink) {
      pay.href = SOLUB.stripeReserveLink;
      pay.removeAttribute('aria-disabled');
    } else {
      pay.removeAttribute('href');
      pay.setAttribute('aria-disabled', 'true');
      pay.classList.add('is-waiting');
      pay.textContent = 'Payment opens 1 February 2027';
      var w = document.getElementById('reserveWaiting');
      if (w) w.hidden = false;
    }
  }
  if (params.get('reserved') === '1') {
    track('reserve_paid');
    var thanks = document.getElementById('reservedThanks');
    if (thanks) thanks.hidden = false;
  }
})();

/* ---------- Live counters ----------
   "X of 100 founding numbers left" and "X of 20 free tastings left". Shows [X] until a real number exists. */
(function counters() {
  [['founding', SOLUB.foundingLeft, SOLUB.foundingTotal], ['tastings', SOLUB.tastingsLeft, SOLUB.tastingsTotal]].forEach(function (c) {
    var el = document.querySelector('[data-counter="' + c[0] + '"]');
    if (!el) return;
    if (typeof c[1] === 'number') {
      el.querySelector('b').textContent = c[1];
      el.style.setProperty('--p', Math.round((1 - c[1] / c[2]) * 100) + '%');
    }
  });
})();

/* ---------- "Country you're from": every country, A–Z (shared list with the passport) ---------- */
(function countryList() {
  var list = document.getElementById('countryOptions');
  if (!list) return;
  fetch('assets/data/solubcard/countries.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
    if (!rows) return;
    list.innerHTML = rows.map(function (row) { return '<option value="' + row[1].replace(/"/g, '&quot;') + '"></option>'; }).join('');
  }).catch(function () {});
})();

/* ---------- Chef story: open + time spent ----------
   kitchen.html has data-story on <main>. Time is sent once, when the page is hidden, in buckets. */
(function storyTimer() {
  var story = document.querySelector('[data-story]');
  if (!story) return;
  var chef = story.getAttribute('data-story');
  track('story_open', { chef: chef });
  var start = Date.now(), sent = false;
  function send() {
    if (sent) return; sent = true;
    var s = Math.round((Date.now() - start) / 1000);
    var bucket = s < 10 ? '0-10s' : s < 30 ? '10-30s' : s < 60 ? '30-60s' : s < 180 ? '1-3min' : '3min+';
    track('story_time', { chef: chef, time: bucket, seconds: String(s) });
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') send(); });
  window.addEventListener('pagehide', send);
})();

/* ---------- My fridge (sketch) ----------
   A virtual copy of the real fridge. Meals arrive in the freezer; move one to the fridge to thaw
   (eat within 24 h); "Scan & eat" takes it out and stamps its country in the passport.
   Demo data only: these are the founding chef's plates, until real orders exist. */
(function myFridge() {
  var root = document.getElementById('myFridge');
  if (!root) return;
  var START = [
    { id: 1, name: 'Pastel de Choclo', chef: 'Benjamín Arévalo', country: 'Chile', flag: 'cl', zone: 'freezer' },
    { id: 2, name: 'Empanadas de Pino', chef: 'Benjamín Arévalo', country: 'Chile', flag: 'cl', zone: 'freezer' },
    { id: 3, name: 'Pastel de Choclo', chef: 'Benjamín Arévalo', country: 'Chile', flag: 'cl', zone: 'freezer' },
    { id: 4, name: 'Empanadas de Pino', chef: 'Benjamín Arévalo', country: 'Chile', flag: 'cl', zone: 'fridge' }
  ];
  var packs, eaten, countries;
  var freezer = root.querySelector('[data-zone="freezer"]');
  var fridge = root.querySelector('[data-zone="fridge"]');
  var stats = { left: document.querySelector('[data-stat="left"]'), eaten: document.querySelector('[data-stat="eaten"]'), countries: document.querySelector('[data-stat="countries"]') };
  var stamps = document.getElementById('passportStamps');
  var openBtns = root.querySelectorAll('.fridge-door');
  var toggle = document.getElementById('fridgeToggle');
  var refill = document.getElementById('fridgeRefill');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function packHTML(p) {
    var inFridge = p.zone === 'fridge';
    return '<div class="pack" data-id="' + p.id + '">' + (inFridge ? '<span class="pack-tag">≤ 24 h</span>' : '') +
      '<b>' + esc(p.name) + '</b><span class="pack-meta"><img class="pack-flag" src="assets/flags/' + p.flag + '.svg" alt="">' + esc(p.country) + ' · ' + esc(p.chef.split(' ')[0]) + '</span>' +
      '<button type="button" data-act="' + (inFridge ? 'eat' : 'thaw') + '">' + (inFridge ? 'Scan &amp; eat' : 'Move to fridge') + '</button></div>';
  }
  function render() {
    var f = packs.filter(function (p) { return p.zone === 'freezer'; });
    var r = packs.filter(function (p) { return p.zone === 'fridge'; });
    freezer.innerHTML = f.length ? f.map(packHTML).join('') : '<p class="fridge-empty">Freezer empty.</p>';
    fridge.innerHTML = r.length ? r.map(packHTML).join('') : '<p class="fridge-empty">Nothing thawing. Move a meal from the freezer.</p>';
    if (stats.left) stats.left.textContent = packs.length;
    if (stats.eaten) stats.eaten.textContent = eaten;
    if (stats.countries) stats.countries.textContent = countries.length;
    if (stamps) {
      stamps.querySelectorAll('.stamp').forEach(function (s, i) {
        var c = countries[i];
        if (c && !s.classList.contains('is-on')) {
          s.classList.add('is-on');
          s.innerHTML = '<span><img src="assets/flags/' + c.flag + '.svg" alt="">' + esc(c.country) + '</span>';
        }
      });
    }
  }
  function reset() {
    packs = START.map(function (p) { return Object.assign({}, p); });
    eaten = 0; countries = [];
    if (stamps) stamps.querySelectorAll('.stamp').forEach(function (s) { s.classList.remove('is-on'); s.innerHTML = 'Next<br>country'; });
    render();
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var el = b.closest('.pack');
    var id = +el.getAttribute('data-id');
    var p = packs.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    el.classList.add('is-gone');
    setTimeout(function () {
      if (b.getAttribute('data-act') === 'thaw') p.zone = 'fridge';
      else {
        packs = packs.filter(function (x) { return x.id !== id; });
        eaten++;
        if (!countries.some(function (c) { return c.flag === p.flag; })) countries.push({ flag: p.flag, country: p.country });
      }
      render();
    }, reduceMotion ? 0 : 300);
  });
  function setOpen(open) {
    root.classList.toggle('is-open', open);
    if (toggle) { toggle.textContent = open ? 'Close My fridge' : 'Open My fridge'; toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  }
  openBtns.forEach(function (d) { d.addEventListener('click', function () { setOpen(true); }); });
  if (toggle) toggle.addEventListener('click', function () { setOpen(!root.classList.contains('is-open')); });
  if (refill) refill.addEventListener('click', function () { reset(); setOpen(true); });
  reset();
})();

(function dishOrbit() {
  var root = document.querySelector('.orbit');
  if (!root) return;
  var slides = [].slice.call(root.querySelectorAll('.orbit-slide'));
  var plates = [].slice.call(root.querySelectorAll('.orbit-plate'));
  var thumbs = [].slice.call(root.querySelectorAll('.orbit-thumb'));
  var arrows = [].slice.call(root.querySelectorAll('.orbit-arrow'));
  var pager = root.querySelector('.orbit-pager b');
  var pin = root.querySelector('.orbit-pin');
  var stage = root.querySelector('.orbit-stage');
  var visual = root.querySelector('.orbit-visual');
  var header = document.querySelector('.site-header');
  var N = slides.length, cur = -1;
  root.style.setProperty('--n', N);
  var pinQuery = matchMedia('(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');

  function headerH() { return header ? header.offsetHeight : 0; }
  function setHeaderVar() { document.documentElement.style.setProperty('--header-h', headerH() + 'px'); }

  function show(i) {
    i = Math.max(0, Math.min(N - 1, i));
    if (i === cur) return;
    cur = i;
    slides.forEach(function (s, k) {
      var on = k === i;
      s.classList.toggle('is-active', on);
      if (on) s.removeAttribute('inert'); else s.setAttribute('inert', '');
    });
    plates.forEach(function (p, k) {
      var o = k - i, a = Math.abs(o);
      p.style.setProperty('--o', o);
      p.style.setProperty('--sc', a === 0 ? 1 : .5);
      p.style.setProperty('--op', a >= 2 ? 0 : 1);
    });
    thumbs.forEach(function (t, k) { if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
    arrows.forEach(function (b) {
      var off = (+b.dataset.step < 0 && i === 0) || (+b.dataset.step > 0 && i === N - 1);
      b.disabled = off;
    });
    if (pager) pager.textContent = (i + 1 < 10 ? '0' : '') + (i + 1);
  }

  function pinned() { return root.classList.contains('is-pinned'); }
  function span() { return pin.offsetHeight - stage.offsetHeight; }

  function go(i) {
    i = Math.max(0, Math.min(N - 1, i));
    if (pinned()) {
      var top = pin.getBoundingClientRect().top + window.scrollY - headerH();
      window.scrollTo({ top: top + span() * (i + .5) / N, behavior: 'smooth' });
    }
    show(i);
  }

  function onScroll() {
    if (!pinned()) return;
    var total = span();
    if (total <= 0) return;
    var p = (headerH() - pin.getBoundingClientRect().top) / total;
    show(Math.min(N - 1, Math.floor(Math.max(0, Math.min(.999, p)) * N)));
  }

  function layout() {
    setHeaderVar();
    root.classList.toggle('is-pinned', pinQuery.matches);
    onScroll();
  }

  arrows.forEach(function (b) { b.addEventListener('click', function () { go(cur + (+b.dataset.step)); }); });
  thumbs.forEach(function (t) { t.addEventListener('click', function () { go(+t.dataset.i); }); });
  root.addEventListener('keydown', function (e) {
    if (e.target.closest('[role="tablist"]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  });
  // swipe on the plates (phones and trackpads); vertical scrolling stays free
  var x0 = null;
  visual.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
  visual.addEventListener('pointerup', function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
  });
  visual.addEventListener('pointercancel', function () { x0 = null; });

  // tabs inside each dish card: Overview / Ingredients
  root.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = [].slice.call(list.querySelectorAll('[role="tab"]'));
    function select(t, focus) {
      tabs.forEach(function (o) {
        var on = o === t;
        o.setAttribute('aria-selected', on ? 'true' : 'false');
        o.tabIndex = on ? 0 : -1;
        document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          select(tabs[(k + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
        }
      });
    });
  });

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });
  window.addEventListener('resize', layout);
  if (pinQuery.addEventListener) pinQuery.addEventListener('change', layout);
  if (reduce.addEventListener) reduce.addEventListener('change', layout);
  show(0);
  layout();
})();

/* ---------- Hero fridge: opens by itself on arrival ----------
   Starts as soon as the fridge is on screen (right away on load for nearly everyone), once.
   "Open it again" closes it instantly and replays the 3-second opening. */
(function heroFridge() {
  var el = document.getElementById('heroFridge');
  if (!el) return;
  function open() { requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-open'); }); }); }
  if (reduceMotion || !('IntersectionObserver' in window)) { el.classList.add('is-open'); }
  else {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); setTimeout(open, 150); }
    }, { threshold: .35 });
    io.observe(el);
  }
  var replay = document.getElementById('heroFridgeReplay');
  if (replay) replay.addEventListener('click', function () {
    el.classList.add('no-anim');
    el.classList.remove('is-open');
    void el.offsetWidth;
    el.classList.remove('no-anim');
    setTimeout(open, 250);
  });
})();

/* ---------- my-fridge.html: Make your fridge ----------
   Open a chef's fridge, add their meals to yours. Kept in this browser only (a convenience: orders open March 2027)
   and sent with the founding-number reservation as "my_fridge", so we learn what people want first. */
var FRIDGE_KEY = 'solub_my_fridge';
function readMyFridge() { try { return JSON.parse(localStorage.getItem(FRIDGE_KEY) || '{}') || {}; } catch (err) { return {}; } }
(function makeFridge() {
  var root = document.getElementById('makeFridge');
  if (!root) return;
  var state = readMyFridge();
  var names = {};
  root.querySelectorAll('[data-add]').forEach(function (b) { names[b.getAttribute('data-add')] = b.getAttribute('data-name'); });
  var mini = document.getElementById('mfMini');
  var list = document.getElementById('mfList');
  function save() { try { localStorage.setItem(FRIDGE_KEY, JSON.stringify(state)); } catch (err) {} }
  function render() {
    var total = 0, items = [], packs = '';
    Object.keys(state).forEach(function (k) {
      var n = state[k] || 0;
      if (!n) return;
      total += n;
      items.push('<li>' + n + ' × ' + (names[k] || k) + '</li>');
      var svg = root.querySelector('#meal-' + k + ' .mf-pack svg');
      for (var i = 0; i < n; i++) packs += svg ? svg.outerHTML : '';
    });
    root.querySelectorAll('[data-qty]').forEach(function (o) { o.textContent = state[o.getAttribute('data-qty')] || 0; });
    root.querySelectorAll('[data-fridge-total]').forEach(function (b) { b.textContent = total; });
    if (list) list.innerHTML = items.length ? items.join('') : '<li class="note">Empty for now. Add meals from a chef\'s fridge.</li>';
    if (mini) mini.innerHTML = packs;
    var bar = document.getElementById('mfBar');
    if (bar) bar.hidden = total === 0;
  }
  root.querySelectorAll('[data-open-chef]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var panel = document.getElementById(b.getAttribute('aria-controls'));
      var open = !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && e.isTrusted) {
        track('fridge_chef_open', { chef: b.getAttribute('data-open-chef') });
        panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });
  root.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]'), rem = e.target.closest('[data-remove]');
    if (add) { var k = add.getAttribute('data-add'); state[k] = Math.min(20, (state[k] || 0) + 1); track('fridge_add', { meal: k }); }
    else if (rem) { var r = rem.getAttribute('data-remove'); state[r] = Math.max(0, (state[r] || 0) - 1); }
    else return;
    save(); render();
  });
  var clear = document.getElementById('mfClear');
  if (clear) clear.addEventListener('click', function () { state = {}; save(); render(); });
  // came from the hero: open the founding chef's fridge straight away
  var first = root.querySelector('[data-open-chef]');
  if (first && root.querySelectorAll('[data-open-chef]').length === 1) first.click();
  render();
})();
// the fridge the person made travels with the founding-number reservation
(function fridgeIntoForm() {
  var input = document.querySelector('#waitlistForm input[name="my_fridge"]');
  if (!input) return;
  var s = readMyFridge();
  input.value = Object.keys(s).filter(function (k) { return s[k] > 0; }).map(function (k) { return k + ' x' + s[k]; }).join(', ');
})();
