/* ─────────────────────────────────────────────────────────
   LAYERED TEXT — "The Approach" section
───────────────────────────────────────────────────────── */
(function () {
  var ul = document.getElementById('lt-list');
  var wrap = document.getElementById('lt-wrap');
  if (!ul || !wrap || typeof gsap === 'undefined') return;

  var lines = [
    { top: '\u00A0', bottom: 'DESIGN' },
    { top: 'DESIGN', bottom: 'BUILD'  },
    { top: 'BUILD',  bottom: 'LIVE'   },
    { top: 'LIVE',   bottom: '\u00A0' }
  ];
  var LH = 88;
  var center = Math.floor(lines.length / 2);

  lines.forEach(function (line, i) {
    var isEven = i % 2 === 0;
    var offsetX = (i - center) * 38;
    var skew = isEven
      ? 'skew(60deg,-30deg) scaleY(0.66667)'
      : 'skew(0deg,-30deg) scaleY(1.33333)';

    var li = document.createElement('li');
    li.style.cssText = [
      'overflow:hidden',
      'position:relative',
      'height:' + LH + 'px',
      'list-style:none',
      'transform:translateX(' + offsetX + 'px) ' + skew
    ].join(';');

    var baseP = [
      'height:' + LH + 'px',
      'line-height:' + (LH - 4) + 'px',
      'padding:0 12px',
      'white-space:nowrap',
      'margin:0',
      'font-size:clamp(32px,5.2vw,76px)',
      'font-weight:900',
      'letter-spacing:-0.04em',
      'text-transform:uppercase',
      'font-family:var(--font-sans)'
    ].join(';');

    var pTop = document.createElement('p');
    pTop.textContent = line.top;
    pTop.style.cssText = baseP + ';color:rgba(12,16,8,0.18)';

    var pBot = document.createElement('p');
    pBot.textContent = line.bottom;
    pBot.style.cssText = baseP + ';color:#0c1008';

    li.appendChild(pTop);
    li.appendChild(pBot);
    ul.appendChild(li);
  });

  var paras = ul.querySelectorAll('p');
  var tl = gsap.timeline({ paused: true });
  tl.to(paras, { y: -LH, duration: 0.75, ease: 'power2.out', stagger: 0.07 });

  wrap.addEventListener('mouseenter', function () { tl.play(); });
  wrap.addEventListener('mouseleave', function () { tl.reverse(); });
}());

/**
 * OAK LEAF DESIGN BUILD — Process Timeline Animations
 *
 * Architecture
 * ────────────
 * • SVG (.pt-svg-line) is a direct child of .process-timeline so it
 *   spans full section width. Path is built in section-relative coords.
 *
 * • Dots (.pt-dot) are also section-level children, positioned by JS
 *   at each path corner — the point where the line turns, in the clear
 *   zone above each card (--pt-step-pt: 88px of top padding).
 *
 * • The container (.pt-inner) is measured via offsetLeft / offsetWidth
 *   so lx/rx stay consistent with the content columns regardless of
 *   how the container centers itself.
 *
 * Tunable constants
 * ─────────────────
 * All spacing, opacity, and motion values live in CONFIG below.
 * CSS mirrors layout values as custom properties on .process-timeline.
 */
(function () {
  'use strict';

  /* ═══════════════════════════════════════════════════════════
     CONFIG — every magic number in one place
     ═══════════════════════════════════════════════════════════
     DOT_OFFSET   How far from the step's top edge the line corner
                  sits. Keep well below --pt-step-pt (88px) so the
                  line passes over clear space, not through card text.

     BRANCH_INSET Pixels from the container element's edge to lx/rx.
                  Smaller = line reaches closer to viewport edge.
                  Increase to route the line inside the content area.

     CARD_FROM_O  Must match CSS --pt-card-from-o (0.25). Cards are
                  never fully invisible — they fade from this value.

     CARD_FROM_Y  px: cards start this many pixels above final position.
                  Keep small (8–16px) for a calm, expensive feel.

     DET_FROM_X   px: detail panels slide in from this distance.

     LINE_SCRUB   ScrollTrigger scrub for the animated line.
                  Higher = more lag (lazier). 1–2 feels editorial.

     DOT_R        Half of --pt-dot-size (48px ÷ 2 = 24). Used to
                  center dots over their path corner.

     MOBILE_BP    Must match @media (max-width: 960px) in CSS.      */
  const C = {
    DOT_OFFSET:   40,    /* px below step top → path corner Y            */
    BRANCH_INSET: 16,    /* px inset from container edge → lx / rx       */
    CARD_FROM_O:  0.25,  /* initial card opacity (≥ 0, ≤ 1)              */
    CARD_FROM_Y: -10,    /* px: card enters from this Y offset            */
    DET_FROM_X:   28,    /* px: detail slides from this X distance        */
    LINE_SCRUB:   1.4,   /* ScrollTrigger scrub (higher = more lag)       */
    DOT_R:        24,    /* half of dot diameter for centering (48 / 2)   */
    MOBILE_BP:   960,    /* breakpoint below which SVG/dots are hidden    */
  };

  const NS = 'http://www.w3.org/2000/svg';
  function mkSVG(tag, attrs) {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function init() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    const section = document.querySelector('.process-timeline');
    if (!section) return;

    const inner = section.querySelector('.pt-inner');
    const svg   = section.querySelector('.pt-svg-line');
    const steps = Array.from(section.querySelectorAll('.pt-step'));
    const dots  = Array.from(section.querySelectorAll('.pt-dot'));

    if (!inner || !svg || !steps.length) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    /* ── MAIN BUILD ──────────────────────────────────────────── */
    function buildAll() {
      /* 1. Clear all previous GSAP inline styles cleanly */
      steps.forEach(step => {
        const card   = step.querySelector('.pt-card');
        const detail = step.querySelector('.pt-detail');
        if (card)   gsap.set(card,   { clearProps: 'all' });
        if (detail) gsap.set(detail, { clearProps: 'all' });
      });
      dots.forEach(dot => dot.classList.remove('is-lit'));

      /* 2. Kill previous ScrollTriggers and clear SVG */
      ScrollTrigger.getAll().forEach(t => t.kill());
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      const W = section.offsetWidth;

      if (W <= C.MOBILE_BP) {
        /* Mobile — CSS (@media max-width: 960px) already sets
           opacity: 1 on both cards and details. No JS animation needed. */
        return;
      }

      buildSVG();
      animateCards();
      animateDetails();
    }

    /* ── SVG ZIGZAG + SCROLL ANIMATION ──────────────────────── */
    function buildSVG() {
      const W = section.offsetWidth;
      const H = section.offsetHeight;

      /* ── Geometry (all values are section-relative) ───────────
         iLeft / iWidth:  container position within section
         cx:              horizontal center — used for gradient reference
         lx / rx:         outer card-box edges (away from spine)
                          lx = left  edge of left  card column (non-alt)
                          rx = right edge of right card column (alt)      */
      const iLeft  = inner.offsetLeft;
      const iWidth = inner.offsetWidth;
      const cx = iLeft + iWidth / 2;

      const stepPt = parseFloat(getComputedStyle(section).getPropertyValue('--pt-step-pt')) || 88;

      /* ── Measure actual card visual edges via BCR ────────────
         BCR differences cancel scroll offset, giving
         scroll-independent section-relative x coordinates.      */
      const sectionRect = section.getBoundingClientRect();
      const nonAltStep  = steps.find(s => !s.classList.contains('pt-step--alt'));
      const altStep     = steps.find(s =>  s.classList.contains('pt-step--alt'));
      const lxBCR = nonAltStep?.querySelector('.pt-card')?.getBoundingClientRect();
      const rxBCR = altStep?.querySelector('.pt-card')?.getBoundingClientRect();

      /* lx = actual left  edge of left  card box (non-alt steps)
         rx = actual right edge of right card box (alt steps)    */
      const lx = lxBCR ? lxBCR.left  - sectionRect.left : iLeft;
      const rx = rxBCR ? rxBCR.right - sectionRect.left : iLeft + iWidth;

      const innerTop = inner.offsetTop;

      /* ── Path corners: very top of each step row ─────────────
         Horizontal crossings happen before card content begins.
         Card animation starts with its top at this Y level.    */
      const cornerYs = steps.map(s => innerTop + s.offsetTop);

      /* ── Dot placement: ~38% down each vertical segment ──────
         Segment = from this step's corner to the next step's corner.
         38% keeps numbers in the upper portion without crowding
         the corner where the line turns.                        */
      const dotPlaceYs = steps.map((s, i) => {
        const segStart = innerTop + s.offsetTop;
        const segEnd   = i < steps.length - 1
          ? innerTop + steps[i + 1].offsetTop
          : innerTop + s.offsetTop + s.offsetHeight;
        return segStart + (segEnd - segStart) * 0.38;
      });

      /* ── Horizontal corner for each step ─────────────────────
         non-alt (card on LEFT)  → lx  (outer left  edge)
         alt     (card on RIGHT) → rx  (outer right edge) */
      const xPos = steps.map(s =>
        s.classList.contains('pt-step--alt') ? rx : lx
      );

      /* ── Build path string ────────────────────────────────────
         Pattern: M cx 0
                  → vertical to dotY[i], horizontal to xPos[i]
                  → (repeat for each step, carrying xPos forward)
                  → vertical to near bottom, horizontal back to cx */
      /* Start at first card's outer edge — clean vertical entry */
      let d = `M ${xPos[0]} 0`;
      steps.forEach((_, i) => {
        const prevX = i === 0 ? xPos[0] : xPos[i - 1];
        d += ` L ${prevX} ${cornerYs[i]} L ${xPos[i]} ${cornerYs[i]}`;
      });
      /* End path at the last step's actual bottom edge — not H * 0.97,
         which extended far into the section's bottom padding.           */
      const lastStep       = steps[steps.length - 1];
      const lastStepBottom = innerTop + lastStep.offsetTop + lastStep.offsetHeight;
      const lastX          = xPos[steps.length - 1];
      d += ` L ${lastX} ${lastStepBottom} L ${cx} ${lastStepBottom} L ${cx} ${H}`;

      /* ── Geometric path lengths to each corner ───────────────
         Calculated without getTotalLength so we can trigger dot
         glow at the exact fractional progress the line arrives. */
      const dotLengths = (() => {
        const lens = [];
        let cum = 0, prevX = xPos[0], prevY = 0;
        steps.forEach((_, i) => {
          cum += Math.abs(cornerYs[i] - prevY);          // vertical to corner
          cum += Math.abs(xPos[i] - prevX);              // horizontal at corner
          /* Light dot when the line front reaches the circle's visual centre,
             which is dotPlaceYs[i] — below the turn corner.                  */
          lens.push(cum + (dotPlaceYs[i] - cornerYs[i]));
          prevY = cornerYs[i];   // path continues from corner, not dot centre
          prevX = xPos[i];
        });
        return lens;
      })();

      /* ── Place dots at their path corners ────────────────────
         Each dot is centered over (xPos[i], dotY[i]).           */
      dots.forEach((dot, i) => {
        if (i >= steps.length) return;
        dot.style.left = `${xPos[i] - C.DOT_R}px`;
        dot.style.top  = `${dotPlaceYs[i] - C.DOT_R}px`;
      });

      /* ── SVG defs: gradient + glow filter ────────────────── */
      const defs = mkSVG('defs', {});

      const grad = mkSVG('linearGradient', {
        id: 'pt-grad',
        gradientUnits: 'userSpaceOnUse',
        x1: cx, y1: 0, x2: cx, y2: H,
      });
      grad.append(
        mkSVG('stop', { offset: '0%',   'stop-color': '#8B9A3A' }),
        mkSVG('stop', { offset: '100%', 'stop-color': '#2C3A1E' })
      );

      const filter = mkSVG('filter', {
        id: 'pt-glow', x: '-80%', y: '-5%', width: '260%', height: '110%',
      });
      const blur = mkSVG('feGaussianBlur', { stdDeviation: '2', result: 'b' });
      const merge = mkSVG('feMerge', {});
      merge.append(
        mkSVG('feMergeNode', { in: 'b' }),
        mkSVG('feMergeNode', { in: 'SourceGraphic' })
      );
      filter.append(blur, merge);
      defs.append(grad, filter);
      svg.appendChild(defs);

      /* ── Ghost background track ──────────────────────────── */
      svg.appendChild(mkSVG('path', {
        d, fill: 'none',
        stroke: 'rgba(44,58,30,0.07)',
        'stroke-width': '1',
        'stroke-linecap': 'square',
        'stroke-linejoin': 'miter',
      }));

      /* ── Animated glowing path ──────────────────────────── */
      const fxPath = mkSVG('path', {
        d, fill: 'none',
        stroke: 'url(#pt-grad)',
        'stroke-width': '1.5',
        'stroke-linecap': 'square',
        'stroke-linejoin': 'miter',
        filter: 'url(#pt-glow)',
      });
      svg.appendChild(fxPath);

      const totalLen = fxPath.getTotalLength();
      gsap.set(fxPath, {
        attr: { 'stroke-dasharray': totalLen, 'stroke-dashoffset': totalLen },
      });

      if (prefersReducedMotion) {
        gsap.set(fxPath, { attr: { 'stroke-dashoffset': 0 } });
        dots.forEach(dot => dot.classList.add('is-lit'));
        return;
      }

      /* ── Segment speed map: horizontal draws fast, vertical draws slow ──
         Build a list of path segments tagged isH (horizontal) or vertical.
         Each segment gets a "virtual length" — the amount of scroll distance
         it consumes. Horizontal = 0.22× cost → 4.5× faster visually.
         Vertical = 1.0× cost → full scroll speed.                          */
      const segs = [];
      let _py = 0;
      steps.forEach((_, i) => {
        const prevX = i === 0 ? xPos[0] : xPos[i - 1];
        const dy = cornerYs[i] - _py;
        const dx = xPos[i] - prevX;
        if (Math.abs(dy) > 0.5) segs.push({ len: Math.abs(dy), isH: false });
        if (Math.abs(dx) > 0.5) segs.push({ len: Math.abs(dx), isH: true  });
        _py = cornerYs[i];
      });
      const dyLast = lastStepBottom - _py;
      const dxCtr  = cx - lastX;
      const dyExt  = H - lastStepBottom;
      if (Math.abs(dyLast) > 0.5) segs.push({ len: Math.abs(dyLast), isH: false });
      if (Math.abs(dxCtr)  > 0.5) segs.push({ len: Math.abs(dxCtr),  isH: true  });
      if (Math.abs(dyExt)  > 0.5) segs.push({ len: Math.abs(dyExt),  isH: false });

      segs.forEach(s => { s.vLen = s.len * (s.isH ? 0.22 : 1.0); });
      const totalVirtual = segs.reduce((sum, s) => sum + s.vLen, 0);

      /* Custom ease: maps normalized scroll progress → normalized path fraction.
         Horizontal segments are compressed in scroll space → appear to zip by. */
      function customEase(t) {
        const targetV = t * totalVirtual;
        let cumV = 0, cumA = 0;
        for (const s of segs) {
          if (cumV + s.vLen >= targetV) {
            const frac = s.vLen > 0 ? (targetV - cumV) / s.vLen : 1;
            return (cumA + frac * s.len) / totalLen;
          }
          cumV += s.vLen;
          cumA += s.len;
        }
        return 1;
      }

      /* Animate a proxy value so scrub lag still applies, but drive dashoffset
         via the custom ease so H/V speeds differ.                            */
      const proxy = { v: 0 };
      gsap.to(proxy, {
        v: totalLen,
        ease: customEase,
        scrollTrigger: {
          trigger: section,
          start: 'top 95%',
          endTrigger: '.process-cta',
          end: 'center 55%',
          scrub: C.LINE_SCRUB,
          onUpdate() {
            fxPath.setAttribute('stroke-dashoffset', totalLen - proxy.v);
            dots.forEach((dot, i) => {
              dot.classList.toggle('is-lit', proxy.v >= dotLengths[i]);
            });
          },
          onLeaveBack() {
            dots.forEach(dot => dot.classList.remove('is-lit'));
          },
        },
      });
    }

    /* ── CARDS — enter from above, settle onto bottom border line ── */
    function animateCards() {
      steps.forEach(step => {
        const card = step.querySelector('.pt-card');
        if (!card) return;

        if (prefersReducedMotion) {
          gsap.set(card, { opacity: 1, y: 0 });
          return;
        }

        const stepPt = parseFloat(
          getComputedStyle(section).getPropertyValue('--pt-step-pt')
        ) || 56;

        /* Measure gap from card bottom to step border-bottom (the line).
           BCR is snapped before any tween from-values are applied so the
           card is still at its natural layout position.                  */
        const cardRect = card.getBoundingClientRect();
        const stepRect = step.getBoundingClientRect();
        const yTarget  = stepRect.bottom - cardRect.bottom;

        /* Last step has border-bottom:none and no content below it,
           so its *bottom* can't scroll far enough to reach the default
           68% mark. Anchor to its *top* instead — always reachable.    */
        const isLast     = step === steps[steps.length - 1];
        const triggerEnd = isLast ? 'top 22%' : 'bottom 74%';

        /* Opacity */
        gsap.fromTo(card,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 85%',
              end: 'top 30%',
              scrub: 0.6,
            },
          }
        );

        /* Y — enters from above, lands exactly on the bottom border line */
        gsap.fromTo(card,
          { y: -stepPt },
          {
            y: yTarget,
            ease: 'none',
            scrollTrigger: {
              trigger: step,
              start: 'top 85%',
              end: triggerEnd,
              scrub: 0.6,
            },
          }
        );
      });
    }

    /* ── DETAILS — subtle scroll-scrubbed vertical reveal ───── */
    function animateDetails() {
      steps.forEach(step => {
        const detail = step.querySelector('.pt-detail');
        if (!detail) return;

        if (prefersReducedMotion) {
          gsap.set(detail, { opacity: 1, y: 0 });
          return;
        }

        /* Opacity — starts already partially visible since the text
           sits in the lower portion of the step row, meaning it
           enters the viewport later and is already partially in view */
        gsap.fromTo(detail,
          { opacity: 0.20 },
          {
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 62%',
              end: 'center 35%',
              scrub: 0.8,
            },
          }
        );

        /* Y — very subtle upward drift, much less than card animation */
        gsap.fromTo(detail,
          { y: 28 },
          {
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 62%',
              end: 'center 25%',
              scrub: 1.2,
            },
          }
        );
      });
    }

    buildAll();

    /* ── RESIZE — debounced full rebuild ─────────────────────── */
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildAll, 250);
    });
  }

  if (document.readyState === 'complete') {
    init();
  } else {
    window.addEventListener('load', init);
  }
})();
