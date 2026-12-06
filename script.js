/* ============================================================
   DANIAL — personal site
   ============================================================ */
(function () {
  'use strict';

  var body = document.body;

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- mobile nav ---------- */
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.menu-btn');
  var scrim = document.querySelector('.scrim');

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (scrim) scrim.classList.toggle('is-open', open);
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });
  }
  if (scrim) scrim.addEventListener('click', function () { setNav(false); });
  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setNav(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) setNav(false);
  });

  /* ---------- photo sliders ---------- */
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var slides = Array.prototype.slice.call(slider.querySelectorAll('.slide'));
    var dots = Array.prototype.slice.call(slider.querySelectorAll('.dot'));
    if (!slides.length) return;
    var index = 0;

    function show(n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === index); });
      dots.forEach(function (d, k) {
        d.classList.toggle('is-active', k === index);
        d.setAttribute('aria-selected', String(k === index));
      });
    }

    slider.querySelectorAll('[data-prev]').forEach(function (b) {
      b.addEventListener('click', function () { show(index - 1); });
    });
    slider.querySelectorAll('[data-next]').forEach(function (b) {
      b.addEventListener('click', function () { show(index + 1); });
    });
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { show(k); });
    });

    slider.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });

    var startX = null;
    slider.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    slider.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 45) show(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
    slider.addEventListener('pointercancel', function () { startX = null; });

    show(0);
  });

  /* ---------- gallery filter ---------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var countEl = document.getElementById('gallery-count');

  function applyFilter(cat) {
    var shown = 0;
    items.forEach(function (item) {
      var match = cat === 'all' || item.getAttribute('data-cat') === cat;
      item.hidden = !match;
      if (match) shown += 1;
    });
    filterButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === cat));
    });
    if (countEl) countEl.textContent = shown + (shown === 1 ? ' photo' : ' photos');
  }

  filterButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      applyFilter(b.getAttribute('data-filter'));
    });
  });

  /* ---------- lightbox ---------- */
  var allTriggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (!allTriggers.length) return;

  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Image viewer');
  lb.innerHTML =
    '<button class="lb-btn lb-close" aria-label="Close viewer">&#10005;</button>' +
    '<button class="lb-btn lb-prev" aria-label="Previous image">&#8249;</button>' +
    '<img alt="">' +
    '<button class="lb-btn lb-next" aria-label="Next image">&#8250;</button>' +
    '<span class="lb-count" aria-live="polite"></span>';
  document.body.appendChild(lb);

  var lbImg = lb.querySelector('img');
  var lbCount = lb.querySelector('.lb-count');
  var active = allTriggers;
  var current = 0;
  var lastFocused = null;

  function visibleTriggers() {
    return allTriggers.filter(function (t) { return !t.hidden && t.offsetParent !== null; });
  }

  function openAt(i) {
    current = (i + active.length) % active.length;
    var t = active[current];
    lbImg.src = t.getAttribute('data-lightbox');
    lbImg.alt = t.getAttribute('data-caption') || '';
    lbCount.textContent = (current + 1) + ' / ' + active.length;
    lb.classList.add('is-open');
    body.classList.add('nav-open');
    lb.querySelector('.lb-close').focus();
  }

  function close() {
    lb.classList.remove('is-open');
    body.classList.remove('nav-open');
    lbImg.src = '';
    if (lastFocused) lastFocused.focus();
  }

  allTriggers.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      active = visibleTriggers();
      lastFocused = t;
      openAt(active.indexOf(t));
    });
  });

  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { openAt(current - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { openAt(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') openAt(current - 1);
    if (e.key === 'ArrowRight') openAt(current + 1);
  });
})();
