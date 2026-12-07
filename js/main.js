/* Flowers 'N' Balloons — main.js */
'use strict';

/* ═══════════════════════════════════════════════════════════════
   GOOGLE ANALYTICS 4  +  GOOGLE ADS CONVERSIONS
   ─────────────────────────────────────────────────────────────
   GA4 property 'flowersnballoons.com' (stream 4076501310).
   Google Ads account 'Shiva' 547-214-5252, conversion action
   "Leads" (conversion type ID 314886155, Submit lead form).
   The conversion fires once on thank-you.html, which is the page
   the enquiry form redirects to after a successful submit.
═══════════════════════════════════════════════════════════════ */
(function () {
  var GA4_ID   = 'G-GP3Q0N8Q9M';            // GA4 measurement ID
  var GADS_ID  = 'AW-809001025';            // Google Ads conversion ID
  var GADS_LBL = 'wt0zCIuQk5YBEMHA4YED';    // "Leads" conversion label
  
  // Don't load on localhost (dev environment)
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') return;

  // Inject gtag.js script
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA4_ID);   // GA4 pageview
  gtag('config', GADS_ID);  // Google Ads

  // Google Ads conversion — thank-you.html is reached only after a
  // successful enquiry submit, so a page-load fire is the conversion.
  if (/(^|\/)thank-you(\.html)?$/.test(window.location.pathname)) {
    gtag('event', 'conversion', {
      send_to: GADS_ID + '/' + GADS_LBL,
      value: 1.0,
      currency: 'INR'
    });
  }

  // Call / WhatsApp / form events: see LEAD EVENT TRACKING below
})();

/* === LEAD EVENT TRACKING (GA4) ===
   One helper, window.fnbTrack(name, params), adds the same context to
   every lead event: page_path, page_type, occasion. Clicks are caught
   with one delegated listener, so links added later (sticky bar, the
   form-failure panel, the exit popup) are tracked too.
   Events: phone_call_click, whatsapp_click (+ link_location),
   form_submit, form_submit_failed, gallery_open.
   Full list and setup notes: docs/MEASUREMENT.md */
(function () {
  var OCCASIONS = {
    'lp-birthday': 'birthday', 'lp-wedding': 'wedding', 'lp-engagement': 'engagement',
    'lp-haldi': 'haldi', 'lp-babyshower': 'baby shower', 'lp-babywelcome': 'baby welcome',
    'lp-namingceremony': 'naming ceremony', 'lp-housewarming': 'housewarming',
    'lp-corporate': 'corporate', 'lp-community': 'community'
  };
  var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  var pageType = page === 'index' ? 'home'
    : OCCASIONS[page] ? 'occasion'
    : page.indexOf('balloon-decoration-') === 0 ? 'area' : 'other';
  var occasion = OCCASIONS[page] || (pageType === 'area' ? 'area: ' + page.slice(19).replace(/-/g, ' ') : 'general');

  window.fnbTrack = function (name, params) {
    var p = { page_path: location.pathname, page_type: pageType, occasion: occasion,
              event_category: 'lead', event_label: location.pathname };
    for (var k in params || {}) if (params[k] !== undefined && params[k] !== '') p[k] = params[k];
    if (typeof window.gtag === 'function') window.gtag('event', name, p);
  };

  // Where on the page a link sits, for the link_location parameter
  var PLACES = [['.cta-bar', 'sticky_bar'], ['.wa-float', 'float_button'], ['.form-fail', 'form_failure'],
    ['.mobile-nav', 'mobile_menu'], ['.header, .lp-header', 'header'], ['.hero, .lp-hero', 'hero'],
    ['footer', 'footer'], ['form, .info-card, .form-card, #quote, #lp-form', 'contact_section']];
  function place(a) {
    for (var i = 0; i < PLACES.length; i++) if (a.closest(PLACES[i][0])) return PLACES[i][1];
    var popup = a.closest('[class*="popup"], [id*="popup"]');
    return popup ? 'exit_popup' : 'page_body';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (href.indexOf('tel:') === 0) window.fnbTrack('phone_call_click', { link_location: place(a) });
    else if (href.indexOf('wa.me/') !== -1) window.fnbTrack('whatsapp_click', { link_location: place(a) });
  }, true);
})();

/* === HEADER SCROLL SHADOW === */
(function () {
  const header = document.querySelector('.header');
  if (!header) return;
  const toggle = () => header.classList.toggle('scrolled', window.scrollY > 10);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
})();

/* === MOBILE NAV === */
(function () {
  const btn = document.querySelector('.hamburger');
  const nav = document.querySelector('.mobile-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    })
  );

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      btn.focus();
    }
  });
})();

/* === ACTIVE NAV LINK === */
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html') || (path === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* === SERVICES TOGGLE === */
(function () {
  const btn = document.querySelector('.js-toggle-services');
  const list = document.querySelector('.services-all-list');
  if (!btn || !list) return;

  // First 8 services stay visible; the rest open with the button
  list.classList.add('is-collapsed');
  btn.hidden = false;
  btn.addEventListener('click', () => {
    const collapsed = list.classList.toggle('is-collapsed');
    btn.setAttribute('aria-expanded', String(!collapsed));
    btn.textContent = collapsed ? '▼ Show All 22 Services' : '▲ Hide Services List';
  });
})();

/* === REVEAL ON SCROLL === */
(function () {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* === 3D CARD TILT === */
(function () {
  const MAX_TILT = 14;
  const sel = '.usp-card, .service-card, .testi-card, .stat-card, .val-card, .step';

  function onMove(e) {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    const ry =  x * MAX_TILT;
    const rx = -y * MAX_TILT;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(14px)`;
    card.style.boxShadow = `${-ry * 2}px ${rx * 2}px 40px rgba(233,30,140,.2), 0 8px 32px rgba(0,0,0,.1)`;
    const icon = card.querySelector('.usp-icon,.service-card-icon,.stars,.val-icon,.step-num');
    if (icon) icon.style.transform = 'translateZ(30px)';
  }

  function onLeave(e) {
    const card = e.currentTarget;
    card.style.transform = '';
    card.style.boxShadow = '';
    const icon = card.querySelector('.usp-icon,.service-card-icon,.stars,.val-icon,.step-num');
    if (icon) icon.style.transform = '';
  }

  document.querySelectorAll(sel).forEach(card => {
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
  });
})();



/* === SERVICES PICKER (quote forms) ===
   Builds a "Choose services" dropdown of tap-to-select chips inside every
   <div class="svc-pick" data-services="PREFIX">. Choices are joined into the
   form's hidden name="services" field, so the form still sends one value. */
(function () {
  var SERVICES = ['Decorations', 'Photography', 'Videography', 'Canvera Albums', 'Catering', 'Music System',
    'Balloon Crafting', 'Tattoo Artist', 'Caricature', 'Bouncing Castle', 'Popcorn Machine', 'Cotton Candy',
    'Chocolate Fountain', 'Photo Booth', 'Return Gifts', 'Pottery Class', 'Balloon Shooting', 'Cartoon Mascot',
    'Ball Pool', 'Sweet Corn'];

  function sync(box) {
    var picked = [];
    box.querySelectorAll('.svc-chip input').forEach(function (c) {
      c.parentNode.classList.toggle('is-on', c.checked);
      if (c.checked) picked.push(c.value);
    });
    box.querySelector('input[name="services"]').value = picked.join(', ');
    var sum = box.querySelector('.svc-dd-text');
    sum.textContent = !picked.length ? 'Choose services' :
      picked.length <= 2 ? picked.join(', ') : picked.slice(0, 2).join(', ') + ' +' + (picked.length - 2) + ' more';
    sum.classList.toggle('is-empty', !picked.length);
  }

  document.querySelectorAll('.svc-pick[data-services]').forEach(function (box) {
    var p = box.getAttribute('data-services');
    var pre = (box.getAttribute('data-preselect') || '').split(',');
    var hidden = box.querySelector('input[name="services"]');
    var label = document.createElement('span');
    label.className = 'svc-pick-label';
    label.id = p + '-svc-label';
    label.innerHTML = 'Services Needed <span class="svc-opt">(choose any)</span>';
    var dd = document.createElement('details');
    dd.className = 'svc-dd';
    var sum = document.createElement('summary');
    sum.className = 'input';
    sum.setAttribute('aria-describedby', label.id);
    sum.innerHTML = '<span class="svc-dd-text"></span>';
    var panel = document.createElement('fieldset');
    panel.className = 'svc-dd-panel';
    panel.innerHTML = '<legend class="sr-only">Services needed</legend>';
    SERVICES.forEach(function (s) {
      var l = document.createElement('label');
      l.className = 'svc-chip';
      var c = document.createElement('input');
      c.type = 'checkbox';
      c.value = s;
      c.checked = pre.indexOf(s) !== -1;
      l.appendChild(c);
      l.appendChild(document.createTextNode(s));
      panel.appendChild(l);
    });
    var done = document.createElement('button');
    done.type = 'button';
    done.className = 'svc-dd-done';
    done.textContent = 'Done';
    done.addEventListener('click', function () { dd.open = false; sum.focus(); });
    panel.appendChild(done);
    dd.appendChild(sum);
    dd.appendChild(panel);
    box.insertBefore(label, hidden);
    box.insertBefore(dd, hidden);
    panel.addEventListener('change', function () { sync(box); });
    dd.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dd.open) { dd.open = false; sum.focus(); }
    });
    sync(box);
  });

  // Back/forward cache restores ticked boxes: rebuild the hidden value from them
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('.svc-pick[data-services]').forEach(function (b) { if (b.querySelector('.svc-dd-text')) sync(b); });
  });
})();


/* === LEADS SHEET (owner's private Google Sheet) ===
   Every enquiry that passes validation is also added as a row to the owner's
   "Website Leads" Google Sheet through a Google Apps Script web app, which
   only appends rows: nobody can read the Sheet through this URL.
   Setup: docs/LEADS_DASHBOARD.md. Until LEADS_SHEET_URL is set, nothing is sent. */
(function () {
  var LEADS_SHEET_URL = '';   // e.g. 'https://script.google.com/macros/s/XXXX/exec'
  if (!LEADS_SHEET_URL) return;
  var KEYS = ['name', 'phone', 'email', 'event_type', 'event_date', 'guests', 'services', 'budget', 'message'];
  document.addEventListener('fnb:lead', function (e) {
    try {
      var form = e.detail && e.detail.form;
      if (!form) return;
      var fd = new FormData(form);
      var body = new URLSearchParams();
      KEYS.forEach(function (k) { body.append(k, String(fd.get(k) || '').trim()); });
      body.append('page', location.pathname || '/');
      body.append('form', form.getAttribute('aria-label') || '');
      // no-cors + keepalive: fire-and-forget, survives the redirect to the thank-you page
      fetch(LEADS_SHEET_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: body }).catch(function () {});
    } catch (err) { /* saving to the Sheet must never break the form */ }
  });
})();


/* === AI AGENTS WEBHOOK (private fnb-agents service) ===
   Every enquiry that passes validation is also sent to the agents service, which stores
   the lead for the owner's admin page. Until AGENTS_WEBHOOK_URL is set, nothing is sent.
   submission_id lets the service ignore a repeat of the same enquiry. */
(function () {
  var AGENTS_WEBHOOK_URL = 'https://web-production-274450f7.up.railway.app/webhooks/website';
  if (!AGENTS_WEBHOOK_URL) return;
  var KEYS = ['name', 'phone', 'email', 'event_type', 'event_date', 'guests', 'services', 'budget', 'message', 'botcheck'];
  function newId() {
    if (window.crypto && crypto.getRandomValues) {
      var a = new Uint8Array(12); crypto.getRandomValues(a);
      return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    }
    return String(Date.now()) + String(Math.random()).slice(2, 12);
  }
  document.addEventListener('fnb:lead', function (e) {
    try {
      var form = e.detail && e.detail.form;
      if (!form) return;
      var fd = new FormData(form);
      var body = new URLSearchParams();
      KEYS.forEach(function (k) { body.append(k, String(fd.get(k) || '').trim()); });
      body.append('consent_whatsapp', fd.get('consent_whatsapp') ? 'yes' : '');
      body.append('page', location.pathname || '/');
      body.append('form', form.getAttribute('aria-label') || '');
      // Same id when the visitor retries the SAME enquiry (stored once); new id if they changed anything
      var sig = body.toString();
      if (!form.dataset.fnbSid || form.dataset.fnbSig !== sig) { form.dataset.fnbSid = newId(); form.dataset.fnbSig = sig; }
      body.append('submission_id', form.dataset.fnbSid);
      // no-cors + keepalive: fire-and-forget, survives the redirect to the thank-you page
      fetch(AGENTS_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: body }).catch(function () {});
    } catch (err) { /* the agents service must never break the form */ }
  });
})();


/* === FORM VALIDATION & SUBMIT === */
(function () {
  var PHONE = '918867121207';

  // Local date as YYYY-MM-DD (event dates can't be in the past)
  var d = new Date();
  var TODAY = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  // Accept "+91 98765 43210", "098765 43210", "9876543210": keep the 10-digit mobile number
  function normPhone(v) {
    var n = v.replace(/\D/g, '');
    if (n.length === 12 && n.indexOf('91') === 0) n = n.slice(2);
    else if (n.length === 11 && n.charAt(0) === '0') n = n.slice(1);
    return n;
  }

  function formEventType(form) {
    var s = form.querySelector('[name="event_type"]');
    return s ? s.value : '';
  }

  function errFor(form, field) {
    return form.querySelector('.field-err[data-err="' + field.name + '"]');
  }

  function check(form, field) {
    var val = field.value.trim();
    var msg = '';
    if (!val) {
      msg = 'This field is required.';
    } else if (field.dataset.pattern) {
      var test = field.type === 'tel' ? normPhone(val) : val;
      if (!new RegExp(field.dataset.pattern).test(test)) msg = field.dataset.patternMsg || 'Invalid format.';
    } else if (field.type === 'date' && val < TODAY) {
      msg = 'Please choose today or a future date.';
    }
    var err = errFor(form, field);
    if (err) { err.textContent = msg; err.classList.toggle('show', !!msg); }
    field.classList.toggle('is-error', !!msg);
    if (msg) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
    return !msg;
  }

  // Shown when the form service fails: the visitor's details go straight to WhatsApp instead
  function showFailure(form) {
    var box = form.querySelector('.form-fail');
    if (!box) {
      box = document.createElement('div');
      box.className = 'form-fail';
      box.setAttribute('role', 'alert');
      form.appendChild(box);
    }
    var f = new FormData(form);
    var lines = ['Hi, I tried to send an enquiry on your website but it did not go through.'];
    [['Name', 'name'], ['Phone', 'phone'], ['Event', 'event_type'], ['Date', 'event_date'], ['Budget', 'budget'], ['Guests', 'guests'], ['Services', 'services'], ['Details', 'message']].forEach(function (p) {
      var v = (f.get(p[1]) || '').toString().trim();
      if (v) lines.push(p[0] + ': ' + v);
    });
    lines.push('Page: ' + location.pathname);
    var wa = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(lines.join('\n'));
    box.innerHTML = '<strong>Sorry, your enquiry didn’t send.</strong>' +
      '<p>Please reach us directly. We reply fast, 9 AM – 9 PM.</p>' +
      '<div class="form-fail-actions">' +
      '<a class="btn btn-primary" href="tel:+' + PHONE + '">Call +91 8867121207</a>' +
      '<a class="btn btn-wa" href="' + wa + '" target="_blank" rel="noopener">Send on WhatsApp</a>' +
      '</div>';
    box.hidden = false;
  }

  document.querySelectorAll('.js-quote-form').forEach(function (form) {
    var fields = form.querySelectorAll('[data-required]');

    fields.forEach(function (field) {
      // Tie each field to its error text for screen readers
      var err = errFor(form, field);
      if (err && field.id) {
        err.id = field.id + '-err';
        field.setAttribute('aria-describedby', err.id);
      }
      if (field.type === 'date') field.min = TODAY;
      // Check a field when the visitor leaves it (only once they've typed something)
      field.addEventListener('blur', function () { if (field.value.trim() || field.classList.contains('is-error')) check(form, field); });
      // Clear the error as soon as the value becomes valid
      field.addEventListener('input', function () { if (field.classList.contains('is-error')) check(form, field); });
      field.addEventListener('change', function () { if (field.classList.contains('is-error')) check(form, field); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      fields.forEach(function (field) { if (!check(form, field) && !firstBad) firstBad = field; });
      if (firstBad) { firstBad.focus(); return; }

      // Honeypot: real visitors never see or tick this box
      var hp = form.querySelector('[name="botcheck"]');
      if (hp && hp.checked) return;

      var phone = form.querySelector('input[type="tel"]');
      if (phone) phone.value = normPhone(phone.value);

      var fail = form.querySelector('.form-fail');
      if (fail) fail.hidden = true;

      // Let js/lead-alert.js send the WhatsApp alert right away (independent of the email service)
      document.dispatchEvent(new CustomEvent('fnb:lead', { detail: { form: form } }));

      var submitBtn = form.querySelector('[type="submit"]');
      var origLabel = submitBtn.dataset.label || submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      form.setAttribute('aria-busy', 'true');

      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;
      fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(form), signal: ctrl ? ctrl.signal : undefined })
        .then(function (res) { return res.json(); })
        .then(function (json) {
          // Web3Forms answers 200 with success:false (e.g. missing access key): treat as failure,
          // don't send the visitor to the thank-you page as if the enquiry went through
          if (!json || !json.success) {
            var rej = new Error((json && json.message) || 'Form service rejected the submission');
            rej.name = 'Rejected';
            throw rej;
          }
          if (timer) clearTimeout(timer);
          // Fire GA4 lead event before redirect
          window.fnbTrack('form_submit', { form_event_type: formEventType(form), form_name: form.getAttribute('aria-label') });
          submitBtn.textContent = '✓ Sent! Taking you on…';
          var ok = form.querySelector('.form-success-msg');
          if (ok) ok.classList.add('show');
          // Redirect to thank-you page (Google Ads conversion fires there)
          setTimeout(function () { window.location.href = 'thank-you.html'; }, 700);
        })
        .catch(function (err) {
          if (timer) clearTimeout(timer);
          window.fnbTrack('form_submit_failed', {
            form_event_type: formEventType(form), form_name: form.getAttribute('aria-label'),
            error_type: !err ? 'network' : err.name === 'AbortError' ? 'timeout' : err.name === 'Rejected' ? 'rejected' : 'network',
            error_message: String((err && err.message) || '').slice(0, 100)
          });
          form.removeAttribute('aria-busy');
          submitBtn.disabled = false;
          submitBtn.textContent = origLabel;
          showFailure(form);
        });
    });
  });
})();

/* === GALLERY LIGHTBOX ===
   Tap or press Enter on a gallery photo to view it full size, with its
   description as the caption. Arrow keys / swipe move between photos,
   Esc or the backdrop closes. Uses the native <dialog>, so focus stays
   inside while open and returns to the photo afterwards. */
(function () {
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.lp-gallery-photo'));
  if (!tiles.length || typeof HTMLDialogElement !== 'function') return;

  var dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.setAttribute('aria-label', 'Photo viewer');
  dlg.innerHTML = '<figure class="lb-fig"><div class="lb-pic"></div><figcaption class="lb-cap"></figcaption></figure>' +
    '<p class="lb-count" aria-live="polite"></p>' +
    '<button type="button" class="lb-btn lb-close" aria-label="Close photo viewer">&times;</button>' +
    '<button type="button" class="lb-btn lb-prev" aria-label="Previous photo">&#8249;</button>' +
    '<button type="button" class="lb-btn lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(dlg);
  var pic = dlg.querySelector('.lb-pic'), cap = dlg.querySelector('.lb-cap'), count = dlg.querySelector('.lb-count');
  var set = [], idx = 0, opener = null;

  function show(i) {
    idx = (i + set.length) % set.length;
    var src = set[idx].querySelector('picture') || set[idx].querySelector('img');
    var clone = src.cloneNode(true);
    // Let the browser pick the largest file (AVIF/WebP/JPG) for the full-screen view
    Array.prototype.forEach.call(clone.querySelectorAll('source'), function (s) { s.sizes = '100vw'; });
    var img = clone.tagName === 'IMG' ? clone : clone.querySelector('img');
    img.removeAttribute('loading');
    img.removeAttribute('width');
    img.removeAttribute('height');
    pic.innerHTML = '';
    pic.appendChild(clone);
    cap.textContent = img.alt || '';
    count.textContent = 'Photo ' + (idx + 1) + ' of ' + set.length;
    var file = (img.getAttribute('src') || '').split('/').pop().split('?')[0].replace(/\.\w+$/, '');
    if (window.fnbTrack) window.fnbTrack('gallery_open', { image: file, gallery: set.gallery });
  }

  function open(tile) {
    var grid = tile.closest('.lp-gallery-grid') || document;
    set = Array.prototype.slice.call(grid.querySelectorAll('.lp-gallery-photo'));
    var sec = tile.closest('section');
    var h = sec && sec.querySelector('h2');
    set.gallery = h ? h.textContent.trim() : 'gallery';
    opener = tile;
    show(set.indexOf(tile));
    dlg.showModal();
    document.documentElement.style.overflow = 'hidden';
    dlg.querySelector('.lb-close').focus();
  }

  dlg.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    pic.innerHTML = '';
    if (opener) opener.focus();
  });
  dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
  dlg.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
  // Click on the dark area around the photo closes the viewer
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('lb-fig')) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });
  var x0 = null;
  dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  tiles.forEach(function (tile) {
    var img = tile.querySelector('img');
    tile.setAttribute('role', 'button');
    tile.setAttribute('tabindex', '0');
    tile.setAttribute('aria-label', 'View larger photo: ' + (img && img.alt ? img.alt : 'decoration photo'));
    tile.addEventListener('click', function () { open(tile); });
    tile.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(tile); }
    });
  });
})();

/* === TESTIMONIALS ===
   Phones: the cards scroll sideways, so the strip gets a label and can be
   scrolled with the keyboard. Wider screens: with more than 6 reviews,
   the rest sit behind a "Show all reviews" button. Card format and how
   to add reviews: docs/TESTIMONIALS.md */
(function () {
  document.querySelectorAll('.testimonials-grid').forEach(function (grid, n) {
    var cards = grid.querySelectorAll('.testi-card');
    function label() {
      // Only the phone layout (flex strip) scrolls; the desktop grid can overhang a few px from card shadows
      if (getComputedStyle(grid).display === 'flex' && grid.scrollWidth > grid.clientWidth + 20) {
        grid.setAttribute('tabindex', '0');
        grid.setAttribute('role', 'region');
        grid.setAttribute('aria-label', 'Client reviews, ' + cards.length + ' in all. Scroll sideways for more.');
      } else {
        grid.removeAttribute('tabindex');
        grid.removeAttribute('role');
        grid.removeAttribute('aria-label');
      }
    }
    label();
    // The full stylesheet loads after this runs, so watch the strip's size rather than the page load
    if ('ResizeObserver' in window) new ResizeObserver(label).observe(grid);
    else window.addEventListener('resize', label, { passive: true });

    if (cards.length <= 6) return;
    if (!grid.id) grid.id = 'reviews-list-' + n;
    grid.classList.add('is-collapsed');
    var wrap = document.createElement('p');
    wrap.className = 'testi-more';
    wrap.innerHTML = '<button type="button" class="btn btn-secondary" aria-expanded="false" aria-controls="' + grid.id + '">Show all ' + cards.length + ' reviews</button>';
    grid.parentNode.insertBefore(wrap, grid.nextSibling);
    var btn = wrap.firstChild;
    btn.addEventListener('click', function () {
      var collapsed = grid.classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', String(!collapsed));
      btn.textContent = collapsed ? 'Show all ' + cards.length + ' reviews' : 'Show fewer reviews';
    });
  });
})();
