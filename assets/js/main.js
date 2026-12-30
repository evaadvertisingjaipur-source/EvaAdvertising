/* ==========================================================================
   EVA ADVERTISING — interactions + the "enter the room" scroll engine
   Content lives in content.js; this file only renders and animates it.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.EVA;
  if (!D) return;
  var B = D.business;
  var doc = document;
  var root = doc.documentElement;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  // Fly mode needs GSAP; if the vendor files failed to load, fall back to the normal page.
  var FLY = root.classList.contains('is-fly') && !!(window.gsap && window.ScrollTrigger);
  if (root.classList.contains('is-fly') && !FLY) {
    root.classList.remove('is-fly');
    root.classList.add('is-static');
  }
  var REDUCE = root.classList.contains('prefers-reduce');

  function wa(text) { return 'https://wa.me/' + B.whatsapp + '?text=' + encodeURIComponent(text); }
  var WA_HELLO = 'Hello EVA Advertising, I would like to know more about your services.';

  /* ------------------------------------------------------------------------
     Icons (24x24, stroke)
     ------------------------------------------------------------------------ */
  var ICONS = {
    panel: '<rect x="3" y="5" width="18" height="10" rx="1.5"/><path d="M7 9h10M7 12h6M8 15v4M16 15v4"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.3 1 2.2h5.2c0-.9.4-1.7 1-2.2A6 6 0 0 0 12 3z"/>',
    print: '<path d="M7 8V4h10v4"/><path d="M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="6" rx="1"/>',
    shop: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9v11h16V9"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9"/><path d="M10 20v-6h4v6"/>',
    van: '<path d="M2 7h11v10H2z"/><path d="M13 10h4l4 4v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    billboard: '<rect x="3" y="4" width="18" height="10" rx="1"/><path d="M8 14v7M16 14v7M6 21h4M14 21h4"/>',
    wall: '<rect x="4" y="4" width="13" height="5" rx="1.2"/><path d="M17 6.5h3v5h-8v3"/><path d="M12 14.5v6"/>',
    stage: '<path d="M3 10l9-6 9 6"/><path d="M5 10v10h14V10"/><path d="M3 10h18"/><path d="M10 20v-5h4v5"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4 4 3 3-2 4 3"/>'
  };

  /* Product illustrations, used until a real photo path is set in content.js */
  var ART = {
    innercut: '<div class="ic-panel"><b>YOUR BRAND</b><i>INNER CUTTING · LED</i></div>',
    lollipop: '<span class="lp-arm"></span><span class="lp-disc"><b>OPEN</b><i>24 × 7</i></span>',
    fabric: '<div class="fb-box"><b>NEW COLLECTION</b><i>in store now</i></div>',
    diamond: '<div class="dm-text">JEWELS</div>' +
      '<span class="dm-star" style="--x:14%;--y:24%;--d:0s"></span>' +
      '<span class="dm-star" style="--x:80%;--y:20%;--d:.7s"></span>' +
      '<span class="dm-star" style="--x:68%;--y:70%;--d:1.2s"></span>' +
      '<span class="dm-star" style="--x:24%;--y:72%;--d:.4s"></span>' +
      '<span class="dm-star" style="--x:47%;--y:14%;--d:1.6s"></span>',
    mirror: '<div class="mr-frame"><i style="--n:.6"></i><i style="--n:1.6"></i><i style="--n:2.6"></i><i style="--n:3.6"></i><i style="--n:4.6"></i><b>OPEN</b></div>',
    mandir: '<div class="md-arch"><b>ॐ</b><i>॥ शुभ लाभ ॥</i></div>',
    stepney: '<div class="st-tyre"><div class="st-cover"><b>YOUR AD</b><i>HERE</i></div></div>'
  };

  /* ------------------------------------------------------------------------
     Render content
     ------------------------------------------------------------------------ */
  // fit: "cover" fills the box (cropping), "contain" shows the whole photo over a
  // blurred copy of itself, "auto" picks contain when the photo is much wider or
  // taller than its box. An item with a focus point is treated as cover.
  function fitOf(item) { return item.fit || (item.focus ? 'cover' : 'auto'); }

  function imgTag(src, focus, alt, fit, nativeLazy, extra) {
    // fly mode hydrates data-src itself (every room sits inside the viewport,
    // so native lazy-loading would fetch everything at once)
    var attr = FLY && !nativeLazy ? 'data-src' : 'loading="lazy" src';
    return '<img ' + attr + '="' + esc(src) + '" alt="' + esc(alt || '') + '" decoding="async"' +
      (fit ? ' data-fit="' + esc(fit) + '"' : '') + (extra ? ' ' + extra : '') +
      (focus ? ' style="object-position:' + esc(focus) + '"' : '') + '>';
  }

  function applyFit(img) {
    var mode = img.getAttribute('data-fit');
    var box = img.parentNode;
    if (!mode || img._fitDone || !box) return;
    var bw = box.clientWidth, bh = box.clientHeight;
    if (!img.naturalWidth || !bw || !bh) return;
    img._fitDone = true;
    if (mode === 'auto') {
      var r = (img.naturalWidth / img.naturalHeight) / (bw / bh);
      mode = r > 1.15 || r < 0.8 ? 'contain' : 'cover';
    }
    if (mode !== 'contain') return;
    var bg = doc.createElement('img');
    bg.className = 'media-bg';
    bg.alt = '';
    bg.setAttribute('aria-hidden', 'true');
    bg.src = img.currentSrc || img.src;
    box.insertBefore(bg, img);
    img.classList.add('fit-contain');
  }
  // "load" does not bubble, so listen in the capture phase
  doc.addEventListener('load', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'IMG') return;
    if (t.hasAttribute('data-fit')) applyFit(t);
    // a landscape video gets a square card in the (portrait) video carousel
    var card = t.parentNode;
    if (card && card.classList && card.classList.contains('vcard') && t.naturalWidth > t.naturalHeight * 1.15) {
      card.classList.add('vcard--land');
      updateVcar();
    }
  }, true);

  var svcGrid = $('#svcGrid');
  svcGrid.innerHTML = D.services.map(function (s, i) {
    // The full description opens in a popup. It is also in the tile as text (not shown),
    // so that search engines can read what each service is.
    return '<button class="svc reveal" type="button" style="--i:' + (i + 1) + '" data-service="' + esc(s.id) + '"' +
      ' aria-label="' + esc(s.title + (s.blurb ? '. ' + s.blurb : '')) + '">' +
      (s.image ? imgTag(s.image, s.focus, s.title) : '') +
      '<span class="svc__icon" aria-hidden="true"><svg viewBox="0 0 24 24">' + (ICONS[s.icon] || ICONS.panel) + '</svg></span>' +
      '<span class="svc__name">' + esc(s.title) + '</span>' +
      '<span class="sr">' + esc(s.detail || s.blurb || '') + '</span>' +
      '<span class="svc__more" aria-hidden="true">→</span></button>';
  }).join('');

  var NP = D.products.length;
  var corridor = $('#corridor');
  corridor.innerHTML = D.products.map(function (p, i) {
    var media = p.image
      ? imgTag(p.image, p.focus, p.title, fitOf(p))
      : '<div class="art art--' + esc(p.art) + '" role="img" aria-label="Illustration: ' + esc(p.title) + '">' + (ART[p.art] || '') + '</div>';
    return '<article class="pcard" style="--hue:' + esc(p.hue || '#ff5a5f') + ';z-index:' + (NP - i) + '">' +
      '<div class="pcard__media">' + media + '</div>' +
      '<div class="pcard__body">' +
      '<span class="pcard__no">' + pad2(i + 1) + ' / ' + pad2(NP) + '</span>' +
      '<h3>' + esc(p.title) + '</h3><p>' + esc(p.blurb) + '</p>' +
      '<button class="btn" type="button" data-enquire="' + esc(p.title) + '">Enquire</button>' +
      '</div></article>';
  }).join('');
  if (D.showRepresentativeNote) $('#repNote').hidden = false;

  // Our work: photos in pages of 6 (in fly mode the camera moves through the pages
  // as you scroll), then one page with a carousel of every video.
  var work = D.work || [];
  var PER_PAGE = 6;
  var hasVideo = work.some(function (w) { return w.type === 'video'; });
  var photoIdx = [], videoIdx = [];
  work.forEach(function (w, i) { (w.type === 'video' ? videoIdx : photoIdx).push(i); });
  var allLabel = work.length + (hasVideo ? (photoIdx.length ? ' photos &amp; videos' : ' videos') : ' photos');

  // One tile, used in the room pages and in the "View all" gallery.
  // Tiles inside pages are loaded page by page (data-paged), not all at once.
  function workTile(w, i, cls, nativeLazy) {
    var paged = nativeLazy ? '' : 'data-paged';
    var inner = w.type === 'video'
      ? (w.poster
          ? imgTag(w.poster, w.focus, w.title, fitOf(w), nativeLazy, paged)
          : '<video muted playsinline preload="metadata" src="' + esc(w.src) + '#t=0.5"></video>') +
        '<span class="wtile__play" aria-hidden="true"></span>'
      : imgTag(w.src, w.focus, w.title, fitOf(w), nativeLazy, paged);
    return '<button class="wtile ' + cls + '" type="button" data-work="' + i + '" aria-label="' +
      esc((w.title || 'Project ' + (i + 1)) + (w.type === 'video' ? ', play video' : ', open larger view')) + '">' +
      inner + (w.title ? '<span class="wtile__cap">' + esc(w.title) + '</span>' : '') + '</button>';
  }

  // Portrait card for the video carousel; opens the player in the lightbox
  function videoCard(w, i) {
    var thumb = w.poster
      ? imgTag(w.poster, w.focus || '50% 50%', (w.title || 'Project') + ' (video)', '', false, 'data-paged')
      : '<video muted playsinline preload="metadata" src="' + esc(w.src) + '#t=0.5"></video>';
    return '<button class="vcard" type="button" data-work="' + i + '" aria-label="' + esc('Play video: ' + (w.title || 'Project video')) + '">' +
      thumb + '<span class="vcard__play" aria-hidden="true"></span>' +
      (w.title ? '<span class="vcard__cap">' + esc(w.title) + '</span>' : '') + '</button>';
  }

  var workPagesEl = $('#workPages');
  var workPageLabels = [];
  (function buildWork() {
    var html = '', p, slice, from;
    if (!work.length) {
      $('#workSub').textContent = 'Photos and videos of our recent projects are coming soon';
      for (p = 0; p < PER_PAGE; p++) {
        html += '<div class="wtile wtile--empty"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS.photo + '</svg><span>Coming soon</span></div>';
      }
      workPagesEl.innerHTML = '<div class="work-page"><div class="work-grid">' + html + '</div></div>';
      $('#workActions').innerHTML = '<a class="btn btn--wa" target="_blank" rel="noopener" href="' +
        esc(wa('Hello EVA Advertising, please share photos of your recent work.')) + '">Ask for our latest work on WhatsApp</a>';
      return;
    }
    for (p = 0; p * PER_PAGE < photoIdx.length; p++) {
      slice = photoIdx.slice(p * PER_PAGE, (p + 1) * PER_PAGE);
      from = p * PER_PAGE + 1;
      html += '<div class="work-page"><div class="work-grid">' +
        slice.map(function (i) { return workTile(work[i], i, '', false); }).join('') + '</div></div>';
      workPageLabels.push((slice.length > 1 ? 'Photos ' + from + '–' + (from + slice.length - 1) : 'Photo ' + from) + ' of ' + photoIdx.length);
    }
    if (videoIdx.length) {
      html += '<div class="work-page work-page--videos"><div class="vcar-wrap">' +
        '<button class="vcar__nav vcar__nav--prev" type="button" aria-label="Previous videos">‹</button>' +
        '<div class="vcar" id="vcar">' + videoIdx.map(function (i) { return videoCard(work[i], i); }).join('') + '</div>' +
        '<button class="vcar__nav vcar__nav--next" type="button" aria-label="More videos">›</button>' +
        '</div></div>';
      workPageLabels.push(videoIdx.length + (videoIdx.length === 1 ? ' video' : ' videos') + ' · tap to play');
    }
    workPagesEl.innerHTML = html;
    var many = workPageLabels.length > 1;
    $('#workSub').textContent = FLY && many
      ? 'Keep scrolling for more photos' + (videoIdx.length ? ' and videos' : '')
      : 'Our recent projects';
    $('#workActions').innerHTML =
      (work.length > PER_PAGE ? '<button class="btn btn--primary" type="button" data-gallery>View all ' + allLabel + '</button>' : '') +
      '<button class="btn btn--ghost work__cta" type="button" data-enquire>Start your project</button>';
  })();

  // Video carousel: arrows appear only when the cards do not all fit
  var vcar = $('#vcar');
  var updateVcar = function () {};
  if (vcar) {
    var vPrev = $('.vcar__nav--prev', vcar.parentNode), vNext = $('.vcar__nav--next', vcar.parentNode);
    updateVcar = function () {
      var max = vcar.scrollWidth - vcar.clientWidth;
      vcar.parentNode.classList.toggle('has-overflow', max > 4);
      vPrev.disabled = vcar.scrollLeft < 4;
      vNext.disabled = vcar.scrollLeft > max - 4;
    };
    var vStep = function (dir) {
      var card = vcar.firstElementChild;
      vcar.scrollBy({ left: dir * ((card ? card.offsetWidth : 200) + 14), behavior: REDUCE ? 'auto' : 'smooth' });
    };
    vPrev.addEventListener('click', function () { vStep(-1); });
    vNext.addEventListener('click', function () { vStep(1); });
    vcar.addEventListener('scroll', updateVcar, { passive: true });
    window.addEventListener('resize', updateVcar);
    window.addEventListener('load', updateVcar);
    updateVcar();
  }

  /* Reviews room: one row of cards that slides sideways (driven by the page scroll
     in fly mode, a swipeable row otherwise). Entries marked  sample: true  are
     layout placeholders: they are only shown with ?reviews=1, and the whole room
     stays off the page until content.js holds at least one real review. */
  var REV_PREVIEW = /[?&]reviews=1(&|$)/.test(location.search);
  var reviews = (D.reviews || []).filter(function (r) { return r && r.text && (REV_PREVIEW || !r.sample); });
  var NR = reviews.length;
  var revTrack = $('#revTrack'), revView = revTrack && revTrack.parentNode;
  var revCards = [], revDots = [], revCur = -1;
  var revGo = function () {};          // go to card i; set per mode below

  function setRev(cur) {
    if (cur === revCur) return;
    revCur = cur;
    revCards.forEach(function (c, i) { c.classList.toggle('is-current', i === cur); });
    $('#revRange').textContent = (cur + 1) + ' of ' + NR;
    revDots.forEach(function (b, i) {
      b.classList.toggle('is-current', i === cur);
      if (i === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    $('#revPrev').disabled = cur <= 0;
    $('#revNext').disabled = cur >= NR - 1;
  }

  (function buildReviews() {
    var room = $('#reviews'), links = $$('a[href="#reviews"]');
    if (!room || !NR) {
      if (room) room.parentNode.removeChild(room);
      links.forEach(function (a) { a.parentNode.removeChild(a); });
      NR = 0;
      return;
    }
    room.hidden = false;
    links.forEach(function (a) { a.hidden = false; });

    revTrack.innerHTML = reviews.map(function (r, i) {
      var n = clamp(Math.round(+r.rating || 0), 0, 5), stars = '', s;
      for (s = 1; s <= 5; s++) stars += s <= n ? '★' : '<i>★</i>';
      var name = String(r.name || 'Customer').trim();
      // a one-line review is set large (like a pull quote) so its card does not look empty
      var len = String(r.text).length;
      var size = len <= 60 ? ' rcard--short' : len <= 130 ? ' rcard--mid' : '';
      return '<article class="rcard' + size + (r.sample ? ' rcard--sample' : '') + '" data-rev="' + i + '">' +
        (n ? '<div class="rcard__stars" role="img" aria-label="Rated ' + n + ' out of 5">' + stars + '</div>' : '') +
        '<blockquote class="rcard__text"><p>' + esc(r.text) + '</p></blockquote>' +
        '<footer class="rcard__who"><span class="rcard__av" aria-hidden="true">' + esc(name.charAt(0).toUpperCase()) + '</span>' +
        '<span class="rcard__id"><b>' + esc(name) + '</b>' + (r.role ? '<small>' + esc(r.role) + '</small>' : '') + '</span>' +
        (r.sample ? '<span class="rcard__tag">Sample</span>' : '') + '</footer></article>';
    }).join('');
    revCards = $$('.rcard', revTrack);

    if (NR > 1) {
      $('#revPager').hidden = false;
      $('#revDots').innerHTML = reviews.map(function (_, i) {
        return '<button type="button" data-rev="' + i + '" aria-label="Review ' + (i + 1) + ' of ' + NR + '"></button>';
      }).join('');
      revDots = $$('button', $('#revDots'));
      if (FLY) $('#revSub').textContent = 'Keep scrolling to read more';
    }

    // a dot, a side card or an arrow brings that review to the centre
    room.addEventListener('click', function (e) {
      var t = e.target.closest('[data-rev], .rev__nav');
      if (!t) return;
      var i = t.hasAttribute('data-rev') ? +t.getAttribute('data-rev') : revCur + (t.id === 'revPrev' ? -1 : 1);
      i = clamp(i, 0, NR - 1);
      if (i !== revCur) revGo(i);
    });

    if (!FLY) {
      // normal page: the row is a native sideways scroller
      var step = function () { return NR > 1 ? revCards[1].offsetLeft - revCards[0].offsetLeft : 1; };
      revGo = function (i) { revTrack.scrollTo({ left: i * step(), behavior: REDUCE ? 'auto' : 'smooth' }); };
      revTrack.addEventListener('scroll', function () {
        setRev(clamp(Math.round(revTrack.scrollLeft / step()), 0, NR - 1));
      }, { passive: true });
    }
    setRev(0);
  })();

  // Room numbers (01, 02 ...) follow the rooms that are actually on the page
  $$('.room .room__no').forEach(function (el, i) { el.textContent = pad2(i + 1); });

  // About room: slow neon ticker of everything on offer
  var ticker = $('#ticker');
  if (ticker) {
    var names = D.services.concat(D.products).map(function (x) { return '<span>' + esc(x.title) + '</span>'; }).join('');
    ticker.innerHTML = names + names;   // doubled so the loop is seamless
  }

  // Links that depend on content.js
  $$('[data-wa]').forEach(function (a) { a.href = wa(WA_HELLO); });
  $$('[data-maps]').forEach(function (a) { a.href = B.mapsLink; });
  $('#year').textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     Opening hours (always shown for India time, wherever the visitor is)
     ------------------------------------------------------------------------ */
  (function hours() {
    var NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var H = B.hours;
    function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
    function fmt(t) { var p = t.split(':'), h = +p[0]; return (h % 12 || 12) + ':' + p[1] + ' ' + (h >= 12 ? 'PM' : 'AM'); }
    function key(d) { return H[d] ? H[d].join('-') : 'x'; }

    var ist = new Date(Date.now() + 5.5 * 3600 * 1000);   // IST = UTC+5:30, no DST
    var today = ist.getUTCDay();
    var now = ist.getUTCHours() * 60 + ist.getUTCMinutes();

    // Group consecutive days (Mon..Sun) that share the same timing
    var order = [1, 2, 3, 4, 5, 6, 0], groups = [];
    order.forEach(function (d) {
      var g = groups[groups.length - 1];
      if (g && g.key === key(d)) g.days.push(d); else groups.push({ key: key(d), days: [d] });
    });
    $('#hoursList').innerHTML = groups.map(function (g) {
      var a = g.days[0], z = g.days[g.days.length - 1];
      var label = g.days.length === 1 ? NAMES[a] : SHORT[a] + ' to ' + SHORT[z];
      var val = H[a] ? fmt(H[a][0]) + ' – ' + fmt(H[a][1]) : 'Closed';
      var cls = (g.days.indexOf(today) > -1 ? 'is-today ' : '') + (H[a] ? '' : 'is-shut');
      return '<div class="' + cls + '"><dt>' + label + '</dt><dd>' + val + '</dd></div>';
    }).join('');

    var el = $('#hoursStatus'), callHours = $('#callHours'), t = H[today];
    if (t && now >= mins(t[0]) && now < mins(t[1])) {
      el.className = 'hours__status is-open';
      el.innerHTML = 'Open now <span>· closes ' + fmt(t[1]) + '</span>';
    } else {
      var when = '';
      if (t && now < mins(t[0])) when = 'today ' + fmt(t[0]);
      else {
        for (var i = 1; i <= 7; i++) {
          var d = (today + i) % 7;
          if (H[d]) { when = (i === 1 ? 'tomorrow' : NAMES[d]) + ' ' + fmt(H[d][0]); break; }
        }
      }
      el.className = 'hours__status is-closed';
      el.innerHTML = 'Closed now' + (when ? ' <span>· opens ' + when + '</span>' : '');
    }
    if (callHours) callHours.textContent = el.textContent;   // same line in the call popup
  })();

  /* ------------------------------------------------------------------------
     Dialogs: enquiry (-> WhatsApp), service detail, work lightbox
     ------------------------------------------------------------------------ */
  var enq = $('#enquiry'), enqForm = $('#enqForm'), interest = $('#enqInterest');
  var detail = $('#detail'), lightbox = $('#lightbox');

  function opts(list) { return list.map(function (x) { return '<option>' + esc(x.title) + '</option>'; }).join(''); }
  interest.innerHTML = '<option>General enquiry</option>' +
    '<optgroup label="Services">' + opts(D.services) + '</optgroup>' +
    '<optgroup label="Products">' + opts(D.products) + '</optgroup>';

  function openDialog(dlg) {
    closeMenu();
    if (dlg.open) return;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeDialog(dlg) { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }

  var callSheet = $('#callSheet');

  // Phone numbers: every "Call" control is filled from content.js
  var phones = (B.phones && B.phones.length ? B.phones : (B.phone ? [{ number: B.phone, display: B.phoneDisplay || B.phone }] : []));
  (function calls() {
    if (!phones.length) return;
    var links = phones.map(function (p) { return '<a href="tel:' + esc(p.number) + '">' + esc(p.display) + '</a>'; });
    var nums = $('#callNums'), enqCall = $('#enqCall'), list = $('#callList');
    if (nums) nums.innerHTML = links.join('');
    if (enqCall) enqCall.innerHTML = links.join(' or ');
    if (list) {
      list.innerHTML = phones.map(function (p) {
        return '<a class="call-item" href="tel:' + esc(p.number) + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>' +
          '<b>' + esc(p.display) + '</b><span>Tap to call</span></a>';
      }).join('');
      list.addEventListener('click', function (e) { if (e.target.closest('a')) closeDialog(callSheet); });
    }
    // without the popup (one number, or no JS) a call button dials the first number
    $$('[data-call]').forEach(function (a) { a.href = 'tel:' + phones[0].number; });
  })();

  /* Business data for search engines (the JSON-LD block in index.html): refresh the
     phone numbers, timings and the services / products list from content.js, so a
     change made there is never out of step with what Google is told. */
  (function syncSchema() {
    var tag = $('script[type="application/ld+json"]');
    if (!tag) return;
    try {
      var data = JSON.parse(tag.textContent);
      var biz = (data['@graph'] || [data]).filter(function (n) { return n['@type'] === 'LocalBusiness'; })[0];
      if (!biz) return;
      if (phones.length) biz.telephone = phones.map(function (p) { return p.number; });
      // map listing, exact pin and social profiles
      if (B.mapsLink) biz.hasMap = B.mapsLink;
      if (B.geo && B.geo.lat && B.geo.lng) biz.geo = { '@type': 'GeoCoordinates', latitude: B.geo.lat, longitude: B.geo.lng };
      var same = Object.keys(B.social || {}).map(function (k) { return B.social[k]; }).concat(B.mapsLink || '')
        .filter(function (u, i, all) { return u && all.indexOf(u) === i; });
      if (same.length) biz.sameAs = same;
      var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      var groups = {}, order = [];
      (B.hours || []).forEach(function (h, d) {
        if (!h) return;
        var k = h.join('-');
        if (!groups[k]) { groups[k] = []; order.push(k); }
        groups[k].push(DAYS[d]);
      });
      if (order.length) {
        biz.openingHoursSpecification = order.map(function (k) {
          var t = k.split('-');
          return { '@type': 'OpeningHoursSpecification', dayOfWeek: groups[k], opens: t[0], closes: t[1] };
        });
      }
      var offers = function (list) {
        return list.map(function (x) { return { '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.title } }; });
      };
      biz.hasOfferCatalog = {
        '@type': 'OfferCatalog', name: 'Signage and branding',
        itemListElement: [
          { '@type': 'OfferCatalog', name: 'Services', itemListElement: offers(D.services) },
          { '@type': 'OfferCatalog', name: 'Products', itemListElement: offers(D.products) }
        ]
      };
      tag.textContent = JSON.stringify(data);
    } catch (err) { /* keep the static version from index.html */ }
  })();

  [enq, detail, lightbox, callSheet].forEach(function (dlg) {
    // click on the backdrop closes
    dlg.addEventListener('click', function (e) {
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog(dlg);
    });
  });
  lightbox.addEventListener('close', function () { $('#lbMedia').innerHTML = ''; });

  function openEnquiry(topic) {
    interest.value = 'General enquiry';
    if (topic) $$('option', interest).forEach(function (o) { if (o.value === topic) interest.value = topic; });
    openDialog(enq);
  }

  enqForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (enqForm.reportValidity && !enqForm.reportValidity()) return;
    var f = enqForm.elements;
    var lines = ['Hello EVA Advertising,', 'I am interested in: ' + f.interest.value, 'Name: ' + f.name.value.trim()];
    if (f.phone.value.trim()) lines.push('Phone: ' + f.phone.value.trim());
    if (f.message.value.trim()) lines.push('Details: ' + f.message.value.trim());
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
    closeDialog(enq);
  });

  var detailTopic = '';
  function openService(id) {
    var s = D.services.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    detailTopic = s.title;
    $('#detailMedia').hidden = !s.image;
    $('#detailTitle').textContent = s.title;
    $('#detailText').textContent = s.detail || s.blurb;
    openDialog(detail);
    // set the photo after the dialog is open, so the smart fit can measure its box
    $('#detailMedia').innerHTML = s.image
      ? '<img src="' + esc(s.image) + '" alt="' + esc(s.title) + '" data-fit="' + esc(s.fit || 'auto') + '">' : '';
  }
  $('#detailCta').addEventListener('click', function () { closeDialog(detail); openEnquiry(detailTopic); });

  var lbIndex = 0;
  function showWork(i) {
    if (!work.length) return;
    lbIndex = (i + work.length) % work.length;
    var w = work[lbIndex];
    $('#lbMedia').innerHTML = w.type === 'video'
      ? '<video controls autoplay playsinline src="' + esc(w.src) + '"' + (w.poster ? ' poster="' + esc(w.poster) + '"' : '') + '></video>'
      : '<img src="' + esc(w.src) + '" alt="' + esc(w.title || '') + '">';
    $('#lbCaption').textContent = (w.title ? w.title + '  ·  ' : '') + (lbIndex + 1) + ' / ' + work.length;
    var many = work.length > 1;
    $('#lbPrev').hidden = !many; $('#lbNext').hidden = !many;
    openDialog(lightbox);
  }
  // "View all": every project in one scrollable grid; a tile opens the lightbox on top
  var gallery = $('#gallery');
  function openGallery() {
    var grid = $('#galGrid');
    if (!grid.firstChild) {
      grid.innerHTML = work.map(function (w, i) { return workTile(w, i, 'gitem', true); }).join('');
    }
    $('#galCount').innerHTML = allLabel;
    openDialog(gallery);
  }

  // swipe left / right in the lightbox on touch screens
  var swipeX = null;
  lightbox.addEventListener('touchstart', function (e) { swipeX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    if (swipeX === null || work.length < 2) return;
    var dx = e.changedTouches[0].clientX - swipeX;
    swipeX = null;
    if (Math.abs(dx) > 60) showWork(lbIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  $('#lbPrev').addEventListener('click', function () { showWork(lbIndex - 1); });
  $('#lbNext').addEventListener('click', function () { showWork(lbIndex + 1); });
  lightbox.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') showWork(lbIndex - 1);
    if (e.key === 'ArrowRight') showWork(lbIndex + 1);
  });

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  var menu = $('#menu'), menuToggle = $('#menuToggle');
  function closeMenu() {
    if (menu.hidden) return;
    menu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  }
  menuToggle.addEventListener('click', function () {
    var open = menu.hidden;
    menu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ------------------------------------------------------------------------
     One click handler for everything declarative
     ------------------------------------------------------------------------ */
  var goTo = function (id) {
    var el = doc.getElementById(id);
    if (el) el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
  };

  doc.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-enquire],[data-close],[data-service],[data-work],[data-gallery],[data-call],a[href^="#"]') : null;
    if (!t) return;
    if (t.hasAttribute('data-close')) { closeDialog(t.closest('dialog')); return; }
    if (t.hasAttribute('data-enquire')) { e.preventDefault(); openEnquiry(t.getAttribute('data-enquire')); return; }
    if (t.hasAttribute('data-service')) { openService(t.getAttribute('data-service')); return; }
    if (t.hasAttribute('data-work')) { showWork(+t.getAttribute('data-work')); return; }
    if (t.hasAttribute('data-gallery')) { openGallery(); return; }
    if (t.hasAttribute('data-call')) {
      // several numbers: let the visitor pick; one number: the link dials it directly
      if (phones.length > 1) { e.preventDefault(); openDialog(callSheet); }
      return;
    }
    var id = t.getAttribute('href').slice(1);
    if (id && doc.getElementById(id)) {
      e.preventDefault();
      closeMenu();
      goTo(id);
    }
  });

  /* ------------------------------------------------------------------------
     Motion preference toggle (only offered to visitors whose device asks for
     reduced motion: they get the normal page unless they opt in)
     ------------------------------------------------------------------------ */
  (function motionToggle() {
    var btn = $('#motionToggle');
    if (!REDUCE) return;
    btn.hidden = false;
    btn.textContent = FLY ? 'Turn off scroll animation' : 'Turn on 3D scroll effect';
    btn.addEventListener('click', function () {
      try { if (FLY) localStorage.removeItem('eva-fly'); else localStorage.setItem('eva-fly', '1'); } catch (err) { /* private mode */ }
      location.href = location.pathname;
    });
  })();

  /* ------------------------------------------------------------------------
     Room backgrounds (wireframe corridor) — both modes
     ------------------------------------------------------------------------ */
  var roomEls = $$('.room');
  roomEls.forEach(function (el) {
    $('.room__bg', el).innerHTML =
      '<svg class="rays" viewBox="0 0 100 100" preserveAspectRatio="none">' +
      '<line x1="0" y1="0" x2="50" y2="50"/><line x1="100" y1="0" x2="50" y2="50"/>' +
      '<line x1="0" y1="100" x2="50" y2="50"/><line x1="100" y1="100" x2="50" y2="50"/></svg>' +
      '<div class="tunnel"><i></i><i></i><i></i><i></i><i></i><i></i></div>';
  });

  function hydrate(ctx, paged) {
    $$(paged ? 'img[data-src]' : 'img[data-src]:not([data-paged])', ctx).forEach(function (img) {
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
    });
  }

  function loadMap() {
    var map = $('#map');
    if (!map || map.classList.contains('is-live') || !B.mapsEmbed) return;
    if (getComputedStyle(map.parentNode).display === 'none') return;   // hidden on phones
    var f = doc.createElement('iframe');
    f.title = 'Map showing EVA Advertising, Sudarshanpura, Jaipur';
    f.loading = 'lazy';
    f.tabIndex = -1;
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = B.mapsEmbed;
    map.insertBefore(f, map.firstChild);
    map.classList.add('is-live');
  }

  /* ========================================================================
     STATIC MODE: normal page, light enhancements only
     ======================================================================== */
  if (!FLY) {
    if ('IntersectionObserver' in window) {
      var mapIO = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { loadMap(); mapIO.disconnect(); }
      }, { rootMargin: '300px' });
      mapIO.observe($('#contact'));
      var navIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          $$('.nav__links a').forEach(function (a) {
            a.classList.toggle('is-current', a.getAttribute('href') === '#' + en.target.id);
          });
        });
      }, { rootMargin: '-45% 0px -45% 0px' });
      roomEls.forEach(function (r) { navIO.observe(r); });
    } else {
      loadMap();
    }
    return;
  }

  /* ========================================================================
     FLY MODE: scroll = moving forward through the rooms
     ------------------------------------------------------------------------
     The page is a fixed stage plus an empty spacer that provides scroll length.
     Scroll position is converted to "u" (units of one screen height):

       room hold  ->  doorway transition  ->  room hold  -> ...

     While a transition runs, the next room grows from a small glowing doorway
     in the centre to full screen, and the current room's content flies past.
     The Products room has a long hold in which the camera walks a corridor of
     product cards. The Work room has a long hold too: it steps through pages of
     six photos, then the video carousel. In the Reviews room (when it is on the
     page) the scroll slides a row of cards sideways, one card per step.
     ======================================================================== */
  var gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  if (window.ScrollToPlugin) gsap.registerPlugin(window.ScrollToPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  var T = 0.9;                 // scroll length of a doorway transition
  var HOLD = 0.36;             // scroll length a room rests at full size
  var GAP = 0.6;               // scroll length between two product cards
  var WGAP = 0.6;              // scroll length between two pages of the Work room
  var RGAP = 0.5;              // scroll length between two cards of the Reviews room
  var DOOR_START = 0.03;       // doorway scale when it first appears
  var CARD_RATIO = Math.log(3.3);   // each card further away is 3.3x smaller
  var EXIT_ZOOM = Math.log(6.5);    // how far the old room's content flies

  var stage = $('#stage'), spacer = $('#scrollSpace'), portal = $('#portal'), flash = $('#flash');
  var hint = $('#hint'), dock = $('#dock'), pCount = $('#pCount');
  var cards = $$('.pcard', corridor);
  var navLinks = $$('.nav__links a');
  var workPages = $$('.work-page', workPagesEl).map(function (el) {
    return { el: el, tiles: $$('.wtile, .vcard', el), on: null, cur: null, hyd: false };
  });
  var WP = workPages.length;

  var progress = doc.createElement('div');
  progress.className = 'progress';
  doc.body.appendChild(progress);

  // --- timeline layout, in units ---
  var rooms = [], roomById = {}, snaps = [], total = 0;
  (function layout() {
    var u = 0, last = roomEls.length - 1;
    roomEls.forEach(function (el, i) {
      var isProducts = el.id === 'products', isWork = el.id === 'work', isReviews = el.id === 'reviews';
      var r = {
        el: el, id: el.id, index: i,
        content: $('.room__content', el),
        ribs: $$('.tunnel i', el),
        rays: $$('.rays line', el),
        accent: el.style.getPropertyValue('--accent-rgb') || '237,50,55',
        label: el.getAttribute('data-label') || el.id,
        holdStart: u,
        state: ''
      };
      r.enterStart = u - T;
      u += isProducts ? HOLD + (NP - 1) * GAP : isWork ? HOLD + (WP - 1) * WGAP : isReviews ? HOLD + (NR - 1) * RGAP : HOLD;
      r.holdEnd = u;
      if (i < last) u += T;
      // where this room "rests"
      r.snap = i === 0 ? 0 : i === last ? r.holdEnd : r.holdStart + HOLD / 2;
      if (isProducts) {
        for (var j = 0; j < NP; j++) snaps.push(r.holdStart + HOLD / 2 + j * GAP);
      } else if (isWork) {
        for (var k = 0; k < WP; k++) snaps.push(r.holdStart + HOLD / 2 + k * WGAP);
      } else if (isReviews) {
        for (var m = 0; m < NR; m++) snaps.push(r.holdStart + HOLD / 2 + m * RGAP);
      } else {
        snaps.push(r.snap);
      }
      rooms.push(r);
      roomById[r.id] = r;
    });
    total = u;
  })();
  var productsRoom = roomById.products;
  var workRoom = roomById.work;
  var revRoom = roomById.reviews;          // undefined while there are no reviews to show
  var lastRoom = rooms.length - 1;

  // --- Reviews room: dots / arrows / side cards / a sideways swipe move the scroll ---
  var revW = 0, revCardW = 0, revStep = 0;
  if (revRoom) {
    revGo = function (i) { jump(revRoom.holdStart + HOLD / 2 + i * RGAP, false); };
    var revTouch = null;
    revView.addEventListener('touchstart', function (e) {
      revTouch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    }, { passive: true });
    revView.addEventListener('touchend', function (e) {
      if (!revTouch) return;
      var dx = e.changedTouches[0].clientX - revTouch.x, dy = e.changedTouches[0].clientY - revTouch.y;
      revTouch = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        var i = clamp(revCur + (dx < 0 ? 1 : -1), 0, NR - 1);
        if (i !== revCur) revGo(i);
      }
    }, { passive: true });
  }

  // --- Work room pager: "Photos 7–12 of 21" + one dot per page ---
  var workRange = $('#workRange'), workDotsEl = $('#workDots'), workDots = [];
  if (WP > 1) {
    $('#workPager').hidden = false;
    workDotsEl.innerHTML = workPages.map(function (_, k) {
      return '<button type="button" data-page="' + k + '" aria-label="' + esc(workPageLabels[k] || 'Page ' + (k + 1)) + '"></button>';
    }).join('');
    workDots = $$('button', workDotsEl);
    workDotsEl.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) jump(workRoom.holdStart + HOLD / 2 + (+b.getAttribute('data-page')) * WGAP, false);
    });
  }

  // --- progress dots ---
  var dotsNav = $('#dots');
  dotsNav.innerHTML = rooms.map(function (r) {
    return '<button type="button" data-goto="' + r.id + '" aria-label="' + esc(r.label) + '"><span>' + esc(r.label) + '</span></button>';
  }).join('');
  var dots = $$('button', dotsNav);
  dotsNav.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) goTo(b.getAttribute('data-goto'));
  });

  // --- measurements ---
  var W = 0, H = 0, unit = 0, lastW = -1, mobile = false, vpY = 0.5, X0 = 0, Y0 = 0, cardFit = 1;
  var pHead = $('.room__head', productsRoom.el), pMeta = $('.corridor__meta', productsRoom.el);
  function measure() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    if (W !== lastW || !unit) { unit = H; lastW = W; }   // ignore URL-bar height changes on phones
    mobile = W <= 860;
    spacer.style.setProperty('--scroll-px', Math.round(total * unit));

    // Corridor geometry: cards travel from the vanishing point towards the viewer
    // and come to rest centred in the free space between the heading and the counter.
    // (offset* values are used because they ignore the zoom transforms.)
    var top = pHead.offsetTop + pHead.offsetHeight;
    var bottom = pMeta.offsetTop;
    var tallest = 0;
    cards.forEach(function (c) { tallest = Math.max(tallest, c.offsetHeight); });
    var free = bottom - top - 20;
    cardFit = tallest ? clamp(free / tallest, 0.6, 1) : 1;
    var restY = (top + bottom) / 2;
    var vpPx = mobile ? top + H * 0.04 : Math.min(H * 0.45, restY - H * 0.06);
    vpY = vpPx / H;
    Y0 = restY - vpPx;
    X0 = mobile ? W * 0.1 : Math.min(W * 0.23, 420);
    var vp = (vpY * 100).toFixed(1);
    productsRoom.el.style.setProperty('--vpy', vp + '%');
    productsRoom.rays.forEach(function (l) { l.setAttribute('y2', vp); });
    updateVcar();

    // Reviews row geometry (computed sizes: exact, and they ignore the transforms)
    if (revRoom) {
      revW = revView.clientWidth;
      revCardW = parseFloat(getComputedStyle(revCards[0]).width) || revCards[0].offsetWidth;
      revStep = revCardW + (parseFloat(getComputedStyle(revTrack).columnGap) || 0);
    }
  }

  // --- drawing ---
  var state = { u: 0 };
  var drawnU = -1, currentRoom = -1, currentCard = -1, currentWorkPage = -1, needsDraw = true;

  function setRoomState(r, s) {
    if (r.state === s) return;
    r.state = s;
    var visible = s === 'enter' || s === 'hold' || s === 'exit';
    r.el.classList.toggle('is-visible', visible);
    r.el.classList.toggle('is-pre', !visible);
    if (visible) hydrate(r.el);
    if ('inert' in r.el) r.el.inert = s !== 'hold';
    if (s === 'before') r.el.classList.remove('is-active');
    if (s === 'hold' || s === 'exit' || s === 'after') r.el.classList.add('is-active');
    if (s !== 'enter') { r.el.style.transform = ''; r.el.style.opacity = ''; }
    if (s !== 'exit') { r.content.style.transform = ''; r.content.style.opacity = ''; }
    if (visible && r.id === 'contact') loadMap();
  }

  function drawTunnel(r, phase) {
    for (var k = 0; k < r.ribs.length; k++) {
      var f = (((k + phase) % 6) + 6) % 6;
      var rib = r.ribs[k].style;
      rib.transform = 'scale(' + (0.07 * Math.pow(1.78, f)).toFixed(4) + ')';
      rib.opacity = (smooth(0, 0.9, f) * (1 - smooth(4.5, 6, f)) * 0.42).toFixed(3);
    }
  }

  function drawCorridor(u) {
    var r = productsRoom;
    var cp = clamp((u - (r.holdStart + HOLD / 2)) / GAP, 0, NP - 1);
    // linger near each card, move faster between them
    var c = cp - 0.5 * Math.sin(2 * Math.PI * cp) / (2 * Math.PI);
    var cur = Math.round(cp);
    for (var j = 0; j < NP; j++) {
      var el = cards[j], s = Math.exp(-(j - c) * CARD_RATIO);
      if (s < 0.045 || s > 2.7) {
        if (el._on) { el._on = false; el.classList.remove('is-on', 'is-current'); }
        continue;
      }
      if (!el._on) { el._on = true; el.classList.add('is-on'); }
      var side = j % 2 ? 1 : -1;
      var x = W / 2 + side * X0 * s;
      var y = vpY * H + Y0 * s;
      var op = smooth(0.045, 0.15, s) * (1 - smooth(1.3, 2.4, s)) * (0.4 + 0.6 * smooth(0.3, 0.92, s));
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%) scale(' + (s * cardFit).toFixed(4) + ')';
      el.style.opacity = op.toFixed(3);
      el.classList.toggle('is-current', j === cur && s > 0.8 && s < 1.25);
    }
    if (cur !== currentCard) {
      currentCard = cur;
      pCount.textContent = pad2(cur + 1) + ' / ' + pad2(NP);
    }
  }

  // Work room: the camera moves through a stack of pages. The page in front flies
  // past (its tiles fade one after another), the next one rises out of the depth.
  function drawWork(u) {
    var pp = clamp((u - (workRoom.holdStart + HOLD / 2)) / WGAP, 0, WP - 1);
    var c = pp - 0.5 * Math.sin(2 * Math.PI * pp) / (2 * Math.PI);   // linger on each page
    var cur = Math.round(pp);
    for (var k = 0; k < WP; k++) {
      var pg = workPages[k], d = k - c, on = d > -1 && d < 1;
      if (!pg.hyd && Math.abs(k - pp) < 1.6) { pg.hyd = true; hydrate(pg.el, true); }
      if (on !== pg.on) { pg.on = on; pg.el.classList.toggle('is-on', on); }
      var isCur = k === cur && Math.abs(d) < 0.12;
      if (isCur !== pg.cur) { pg.cur = isCur; pg.el.classList.toggle('is-current', isCur); }
      if (!on) continue;
      var n = pg.tiles.length, i, t, a, st;
      if (d > 0) {
        t = 1 - d;                                       // arriving from the depth
        pg.el.style.transform = 'scale(' + (0.62 + 0.38 * smooth(0.3, 1, t)).toFixed(4) + ')';
        for (i = 0; i < n; i++) {
          a = smooth(0.42 + i * 0.045, 0.74 + i * 0.045, t);
          st = pg.tiles[i].style;
          st.opacity = a.toFixed(3);
          st.transform = 'translate3d(0,' + ((1 - a) * 26).toFixed(1) + 'px,0)';
        }
      } else {
        t = -d;                                          // in front, or flying past
        pg.el.style.transform = t > 0.0005 ? 'scale(' + Math.exp(0.95 * t).toFixed(4) + ')' : '';
        for (i = 0; i < n; i++) {
          a = 1 - smooth(0.04 + i * 0.04, 0.46 + i * 0.04, t);
          st = pg.tiles[i].style;
          st.opacity = a.toFixed(3);
          st.transform = '';
        }
      }
    }
    if (cur !== currentWorkPage) {
      currentWorkPage = cur;
      if (workRange) workRange.textContent = workPageLabels[cur] || '';
      workDots.forEach(function (b, k) {
        b.classList.toggle('is-current', k === cur);
        if (k === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    }
  }

  // Reviews room: the row slides sideways so that the card for this scroll position
  // sits in the centre; cards on either side are smaller and dimmer.
  function drawReviews(u) {
    var rp = clamp((u - (revRoom.holdStart + HOLD / 2)) / RGAP, 0, NR - 1);
    var c = rp - 0.5 * Math.sin(2 * Math.PI * rp) / (2 * Math.PI);   // linger on each card
    revTrack.style.transform = 'translate3d(' + (revW / 2 - revCardW / 2 - c * revStep).toFixed(1) + 'px,0,0)';
    for (var i = 0; i < NR; i++) {
      var d = Math.abs(i - c), near = 1 - smooth(0, 1, d);
      var s = 0.86 + 0.14 * near;
      // a smaller side card keeps its inner edge, so it still peeks in on a phone
      var hug = (i < c ? 1 : -1) * (1 - s) * revCardW / 2;
      var st = revCards[i].style;
      st.transform = 'translate3d(' + hug.toFixed(1) + 'px,0,0) scale(' + s.toFixed(4) + ')';
      st.opacity = (0.2 + 0.2 * (1 - smooth(1, 2, d)) + 0.6 * near).toFixed(3);
    }
    setRev(Math.round(rp));
  }

  function draw(u) {
    var doorOn = false, flashOp = 0, flashAccent = '', cur = 0;

    for (var i = 0; i < rooms.length; i++) {
      var r = rooms[i], t;

      if (i > 0 && u < r.enterStart) {
        setRoomState(r, 'before');
      } else if (i > 0 && u < r.holdStart) {
        // coming through the doorway
        setRoomState(r, 'enter');
        t = (u - r.enterStart) / T;
        var s = Math.pow(DOOR_START, 1 - t);          // exponential = constant zoom speed
        var fadeIn = Math.min(1, t / 0.06);
        r.el.style.transform = 'scale(' + s.toFixed(5) + ')';
        r.el.style.opacity = fadeIn.toFixed(3);
        r.el.classList.toggle('is-active', t > 0.8);
        portal.style.width = (W * s).toFixed(1) + 'px';
        portal.style.height = (H * s).toFixed(1) + 'px';
        portal.style.opacity = (fadeIn * (1 - smooth(0.84, 1, t))).toFixed(3);
        portal.style.setProperty('--accent-rgb', r.accent);
        doorOn = true;
        if (t > 0.5) cur = i;
      } else if (i === lastRoom || u <= r.holdEnd) {
        setRoomState(r, 'hold');
        cur = i;
      } else if (u < r.holdEnd + T) {
        // the room we are leaving: its content rushes past the camera
        setRoomState(r, 'exit');
        t = (u - r.holdEnd) / T;
        r.content.style.transform = 'scale(' + Math.exp(EXIT_ZOOM * t).toFixed(4) + ')';
        r.content.style.opacity = (1 - smooth(0.02, 0.5, t)).toFixed(3);
        if (t <= 0.5) cur = i;
      } else {
        setRoomState(r, 'after');
      }

      // glow burst as a doorway fills the screen
      if (i > 0) {
        var near = 1 - Math.abs(u - r.holdStart) / (T * 0.12);
        if (near > flashOp) { flashOp = near; flashAccent = r.accent; }
      }
    }

    if (!doorOn) portal.style.opacity = '0';
    flash.style.opacity = flashOp > 0 ? (flashOp * 0.55).toFixed(3) : '0';
    if (flashOp > 0) flash.style.setProperty('--accent-rgb', flashAccent);

    if (productsRoom.state !== 'before' && productsRoom.state !== 'after') drawCorridor(u);
    if (workRoom.state !== 'before' && workRoom.state !== 'after') drawWork(u);
    if (revRoom && revRoom.state !== 'before' && revRoom.state !== 'after') drawReviews(u);

    progress.style.transform = 'scaleX(' + clamp(u / total, 0, 1).toFixed(4) + ')';
    hint.classList.toggle('is-gone', u > 0.08);

    if (cur !== currentRoom) {
      currentRoom = cur;
      var id = rooms[cur].id;
      dots.forEach(function (d, k) {
        d.classList.toggle('is-current', k === cur);
        if (k === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
      navLinks.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + id); });
      dock.classList.toggle('is-tucked', id === 'contact');
      try { history.replaceState(null, '', cur === 0 ? location.pathname + location.search : '#' + id); } catch (err) { /* file:// */ }
    }
  }

  function tick(time) {
    var u = state.u;
    // slow idle drift keeps the corridor alive even when nobody scrolls
    var phase = u * 2.4 + (REDUCE ? 0 : time * 0.045);
    for (var i = 0; i < rooms.length; i++) {
      var s = rooms[i].state;
      if (s === 'enter' || s === 'hold' || s === 'exit') drawTunnel(rooms[i], phase);
    }
    if (needsDraw || Math.abs(u - drawnU) > 0.00005) {
      drawnU = u;
      needsDraw = false;
      draw(u);
    }
  }

  // --- wire scroll -> u ---
  measure();

  // Snap: when scrolling stops, settle on the next rest point in the direction of
  // travel (so one wheel notch or a short swipe always completes the move).
  // Skipped while a menu/link jump is in flight.
  var jumping = false;
  function snapTo(value, self) {
    if (jumping) return value;
    var u = value * total, dir = self ? self.direction : 1, eps = 0.012, i;
    if (dir >= 0) {
      for (i = 0; i < snaps.length; i++) if (snaps[i] >= u - eps) return snaps[i] / total;
      return 1;
    }
    for (i = snaps.length - 1; i >= 0; i--) if (snaps[i] <= u + eps) return snaps[i] / total;
    return 0;
  }

  var tween = gsap.to(state, {
    u: total,
    ease: 'none',
    scrollTrigger: {
      start: 0,
      end: function () { return total * unit; },
      scrub: 0.55,
      invalidateOnRefresh: true,
      snap: { snapTo: snapTo, inertia: false, duration: { min: 0.25, max: 0.8 }, delay: 0.07, ease: 'power2.inOut' }
    }
  });
  var st = tween.scrollTrigger;
  gsap.ticker.add(tick);

  function jump(u, instant) {
    var y = Math.round(u * unit);
    if (instant || !window.ScrollToPlugin) {
      window.scrollTo(0, y);
      ScrollTrigger.update();
      var sm = st.getTween && st.getTween();
      if (sm) sm.progress(1);
      return;
    }
    var dist = Math.abs(u - state.u);
    jumping = true;
    gsap.to(window, {
      scrollTo: { y: y, autoKill: false },
      duration: clamp(dist * 0.5, 0.7, 2.4),
      ease: 'power2.inOut',
      overwrite: true,
      onComplete: function () { gsap.delayedCall(0.2, function () { jumping = false; }); }
    });
  }
  goTo = function (id) { var r = roomById[id]; if (r) jump(r.snap, false); };

  window.addEventListener('resize', function () {
    measure();
    ScrollTrigger.refresh();
    needsDraw = true;
  });

  // Deep link (#services etc.) or ?u= for testing a scroll position
  var mU = /[?&]u=([\d.]+)/.exec(location.search);
  var startId = location.hash.slice(1);
  if (mU) jump(clamp(parseFloat(mU[1]), 0, total), true);
  else if (startId && roomById[startId] && roomById[startId].index > 0) jump(roomById[startId].snap, true);

  // Hash edited by hand / back-forward: travel to that room
  window.addEventListener('hashchange', function () {
    var r = roomById[location.hash.slice(1)];
    if (r && r.index !== currentRoom) jump(r.snap, false);
  });

  // Warm up the images of rooms the visitor has not reached yet
  window.addEventListener('load', function () {
    setTimeout(function () {
      hydrate(doc);
      if (workPages[0]) { workPages[0].hyd = true; hydrate(workPages[0].el, true); }
    }, 1800);
  });

  // Small hook for debugging / tests
  window.EVA_FLY = { rooms: rooms, snaps: snaps, total: total, state: state, jump: jump };
})();
