/**
 * OAK LEAF DESIGN BUILD — Hero Scroll-Driven Video
 *
 * 195 frames (5 videos @ 12fps, 1280px wide) play back-to-back.
 * Scroll progress (0→1) over the 700vh hero section controls:
 *   1. Frame index on canvas (cover-fit, Retina-aware)
 *   2. Nav + initial hero text fade (0→7% progress)
 *   3. Stage text overlay cards ("From concept...", etc.)
 */
(function () {
  'use strict';

  /* ─── Config ─────────────────────────────────────────────── */
  var TOTAL_FRAMES = 195;
  var FADE_RANGE   = 0.07;   // Initial content fades out by 7% progress

  /* ─── DOM refs ───────────────────────────────────────────── */
  var canvas    = document.getElementById('hero-canvas');
  var heroWrap  = document.getElementById('hero-scroll-wrap');
  var fadeGroup = document.getElementById('hero-fade-group');
  var nav       = document.querySelector('.nav');

  if (!canvas || !heroWrap) return;

  var ctx = canvas.getContext('2d');

  /* ─── Text overlay cards ─────────────────────────────────── */
  var cards = Array.prototype.slice.call(
    document.querySelectorAll('.htc')
  ).map(function (el) {
    return {
      el:   el,
      show: parseFloat(el.dataset.show),
      hide: parseFloat(el.dataset.hide)
    };
  });

  function updateCards(progress) {
    cards.forEach(function (c) {
      var shouldBeActive = progress >= c.show && progress < c.hide;
      if (shouldBeActive && !c.el.classList.contains('is-active')) {
        c.el.classList.add('is-active');
      } else if (!shouldBeActive && c.el.classList.contains('is-active')) {
        c.el.classList.remove('is-active');
      }
    });
  }

  /* ─── Frame pool ─────────────────────────────────────────── */
  var frames      = new Array(TOTAL_FRAMES);
  var loadedCount = 0;
  var currentFrame = 0;

  function framePath(i) {
    var n = String(i + 1);
    while (n.length < 4) n = '0' + n;
    return 'frames/frame_' + n + '.jpg';
  }

  function preload() {
    for (var i = 0; i < TOTAL_FRAMES; i++) {
      (function (idx) {
        var img = new Image();
        img.onload = function () { loadedCount++; };
        img.src = framePath(idx);
        frames[idx] = img;
      })(i);
    }
  }

  /* ─── Canvas sizing (Retina-aware) ───────────────────────── */
  function resize() {
    var dpr = window.devicePixelRatio || 1;
    canvas.width  = Math.floor(window.innerWidth  * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width  = window.innerWidth  + 'px';
    canvas.style.height = window.innerHeight + 'px';
    draw(currentFrame);
  }

  /* ─── Frame drawing — cover-fit ──────────────────────────── */
  function draw(idx) {
    var img = frames[idx];
    if (!img || !img.complete || !img.naturalWidth) return;

    var cw = canvas.width;
    var ch = canvas.height;
    var iw = img.naturalWidth;
    var ih = img.naturalHeight;

    var scale = Math.max(cw / iw, ch / ih);
    var sw = iw * scale;
    var sh = ih * scale;
    var sx = (cw - sw) * 0.5;
    var sy = (ch - sh) * 0.5;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }

  /* ─── Scroll update ──────────────────────────────────────── */
  var rafPending      = false;
  var lastNavOpacity  = -1;
  var lastFadeOpacity = -1;

  function update() {
    rafPending = false;

    var rect      = heroWrap.getBoundingClientRect();
    var scrolled  = Math.max(0, -rect.top);
    var maxScroll = heroWrap.offsetHeight - window.innerHeight;
    var progress  = maxScroll > 0
      ? Math.max(0, Math.min(1, scrolled / maxScroll))
      : 0;
    var vh = window.innerHeight;

    /* Frame index — linear map across all 195 frames */
    var targetFrame = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));
    if (targetFrame !== currentFrame) {
      currentFrame = targetFrame;
      draw(currentFrame);
    }

    /* ── Nav: restores when above OR past the hero section ── */
    var navOpacity = (rect.top > 0 || rect.bottom < vh)
      ? 1
      : Math.max(0, Math.min(1, 1 - progress / FADE_RANGE));

    if (nav && navOpacity !== lastNavOpacity) {
      nav.style.opacity = navOpacity;
      lastNavOpacity = navOpacity;
    }

    /* ── Hero content: fades out and stays out ───────────── */
    /* Resets only if completely above hero (e.g. user scrolled back to top) */
    var fadeOpacity = rect.top > 0
      ? 1
      : Math.max(0, Math.min(1, 1 - progress / FADE_RANGE));

    if (fadeGroup && fadeOpacity !== lastFadeOpacity) {
      fadeGroup.style.opacity = fadeOpacity;
      lastFadeOpacity = fadeOpacity;
    }

    /* Stage text overlay cards */
    updateCards(progress);
  }

  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(update);
  }

  /* ─── Repaint while frames load ──────────────────────────── */
  var repaintTimer = setInterval(function () {
    draw(currentFrame);
    if (loadedCount >= TOTAL_FRAMES) clearInterval(repaintTimer);
  }, 300);

  /* ─── Init ───────────────────────────────────────────────── */
  preload();
  resize();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize);

})();
