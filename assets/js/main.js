(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero entrance: once fonts and the hero photo are ready
  function go() {
    doc.classList.add('loaded');
    setTimeout(function () {
      var d = document.querySelector('[data-hero-draw]');
      if (d) d.classList.add('is-drawn');
    }, reduce ? 0 : 380);
  }
  var heroImg = document.querySelector('.hero-photo img');
  var ready = [document.fonts ? document.fonts.ready : Promise.resolve()];
  if (heroImg && !heroImg.complete) ready.push(new Promise(function (r) { heroImg.addEventListener('load', r); heroImg.addEventListener('error', r); }));
  Promise.race([Promise.all(ready), new Promise(function (r) { setTimeout(r, 1200); })]).then(function () { requestAnimationFrame(go); });

  // Header state and mobile call bar
  var head = document.querySelector('.site-head');
  var bar = document.querySelector('[data-callbar]');
  var hero = document.querySelector('.hero');
  function onScroll() {
    var y = window.scrollY;
    head.classList.toggle('is-scrolled', y > 40);
    if (bar) bar.classList.toggle('show', !hero || y > hero.offsetHeight * 0.55);
    runProgress();
  }

  // Services: the conduit run fills as you scroll past the list
  var run = document.querySelector('[data-run]');
  function runProgress() {
    if (!run) return;
    var r = run.parentNode.getBoundingClientRect();
    var vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height));
    run.style.transform = 'scaleY(' + (reduce ? 1 : p.toFixed(3)) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', runProgress);
  onScroll();

  // Mobile menu
  var menuBtn = document.querySelector('[data-menu]');
  var menu = document.getElementById('mobile-menu');
  function closeMenu() { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });

  // Active section in the nav
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a.navlink'));
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.setAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id ? 'true' : 'false'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['services', 'recent-job', 'about', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el) secObs.observe(el); });
  }

  // Scroll reveals, drawn lines and the job sheet ticks
  var targets = Array.prototype.slice.call(document.querySelectorAll('.rv, [data-draw], [data-sheet]'));
  // clip-path hides a target from IntersectionObserver, so watch its parent instead
  document.querySelectorAll('.clip-rv').forEach(function (el) { el.parentNode._rvChild = el; el.parentNode.setAttribute('data-clip-host', ''); targets.push(el.parentNode); });
  if ('IntersectionObserver' in window && !reduce) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        if (t.hasAttribute('data-draw')) t.classList.add('is-drawn');
        else if (t.hasAttribute('data-sheet')) t.classList.add('is-ticked');
        else if (t._rvChild) t._rvChild.classList.add('in');
        else t.classList.add('in');
        obs.unobserve(t);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    targets.forEach(function (t) { obs.observe(t); });
  } else {
    targets.forEach(function (t) { (t._rvChild || t).classList.add('in', 'is-drawn', 'is-ticked'); });
  }

  // Job sheet: choose a line to see its photo
  var rows = Array.prototype.slice.call(document.querySelectorAll('.sheet-row'));
  var photo = document.getElementById('job-photo');
  var desktop = window.matchMedia('(min-width: 1024px)');
  function select(row, focus) {
    rows.forEach(function (r) {
      var on = r === row;
      r.setAttribute('aria-selected', String(on));
      r.tabIndex = on ? 0 : -1;
      var panel = r.nextElementSibling;
      if (panel && panel.classList.contains('sheet-panel')) panel.classList.toggle('open', on);
    });
    if (focus) row.focus();
    var name = row.getAttribute('data-img');
    if (photo && photo.getAttribute('data-name') !== name) {
      photo.setAttribute('data-name', name);
      photo.srcset = 'images/work/' + name + '-sm.webp 600w, images/work/' + name + '.webp 1200w';
      photo.src = 'images/work/' + name + '.webp';
      photo.alt = row.getAttribute('data-alt');
      if (!reduce) { photo.classList.remove('swap-in'); void photo.offsetWidth; photo.classList.add('swap-in'); }
    }
  }
  if (photo) photo.setAttribute('data-name', 'job-002');
  rows.forEach(function (row, i) {
    row.tabIndex = i === 0 ? 0 : -1;
    row.addEventListener('click', function () { select(row); });
    if (desktop.matches) row.addEventListener('mouseenter', function () { if (desktop.matches) select(row); });
    row.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = rows[(i + 1) % rows.length];
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = rows[(i - 1 + rows.length) % rows.length];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });

  // Lightbox
  var lb = document.querySelector('[data-lightbox]') || document.createElement('div');
  if (!lb.querySelector('[data-lb-img]')) lb.innerHTML = '<img data-lb-img><p data-lb-cap></p><button data-lb-close></button><button data-lb-prev></button><button data-lb-next></button>';
  var lbImg = lb.querySelector('[data-lb-img]');
  var lbCap = lb.querySelector('[data-lb-cap]');
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('[data-gallery] .thumb'));
  var idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + thumbs.length) % thumbs.length;
    var t = thumbs[idx];
    lbImg.src = t.getAttribute('data-full');
    lbImg.width = +t.getAttribute('data-w');
    lbImg.height = +t.getAttribute('data-h');
    lbImg.alt = t.getAttribute('data-cap');
    lbCap.textContent = t.getAttribute('data-cap') + '  (' + (idx + 1) + ' of ' + thumbs.length + ')';
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lb.querySelector('[data-lb-close]').focus();
  }
  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  thumbs.forEach(function (t, i) { t.addEventListener('click', function () { openLb(i); }); });
  var openCurrent = document.querySelector('[data-open-current]');
  if (openCurrent) openCurrent.addEventListener('click', function () {
    var name = photo.getAttribute('data-name');
    var i = thumbs.findIndex(function (t) { return t.getAttribute('data-full').indexOf(name + '.webp') > -1; });
    openLb(Math.max(0, i));
  });
  lb.querySelector('[data-lb-close]').addEventListener('click', closeLb);
  lb.querySelector('[data-lb-prev]').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('[data-lb-next]').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (lb.classList.contains('open')) closeLb(); else if (menu.classList.contains('open')) { closeMenu(); menuBtn.focus(); } }
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'Tab') {
      var f = lb.querySelectorAll('button');
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });

  // Quote form: inline validation and a sending state
  var form = document.querySelector('[data-form]');
  if (form) {
    var fields = form.querySelectorAll('input[name]:not([type=hidden]):not([name=_honey]), select, textarea');
    function check(el) {
      var ok = el.checkValidity() && (!el.required || el.value.trim() !== '');
      el.closest('.field').classList.toggle('invalid', !ok);
      el.setAttribute('aria-invalid', String(!ok));
      return ok;
    }
    fields.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value) check(el); });
      el.addEventListener('input', function () { if (el.closest('.field').classList.contains('invalid')) check(el); });
    });
    form.addEventListener('submit', function (e) {
      var first = null;
      fields.forEach(function (el) { if (!check(el) && !first) first = el; });
      if (first) { e.preventDefault(); first.focus(); return; }
      var btn = form.querySelector('[data-submit]');
      btn.disabled = true;
      btn.style.opacity = '.75';
      btn.querySelector('[data-label]').textContent = 'Sending…';
    });
  }
})();
