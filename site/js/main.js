/**
 * OAK LEAF DESIGN BUILD — Main JavaScript
 * GSAP + ScrollTrigger animations, nav behavior, UI interactions
 */

/* ─────────────────────────────────────────────────────────
   REDUCED MOTION GUARD
───────────────────────────────────────────────────────── */
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

/* ─────────────────────────────────────────────────────────
   GSAP INITIALIZATION
───────────────────────────────────────────────────────── */
if (typeof gsap !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  if (prefersReducedMotion) {
    gsap.globalTimeline.timeScale(0);
  }

  /* ── HERO ENTRANCE ───────────────────────────────────── */
  const heroTl = gsap.timeline({ delay: 0.2 });

  if (document.querySelector('.hero-eyebrow')) {
    heroTl
      .to('.hero-eyebrow', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out'
      })
      .to('.hero-headline', {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power2.out'
      }, '-=0.4')
      .to('.hero-sub', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out'
      }, '-=0.5')
      .to('.hero-ctas', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.4')
      .to('.hero-scroll', {
        opacity: 0.5,
        duration: 0.5
      }, '-=0.2');
  }

  /* ── SECTION REVEAL — HEADLINES ─────────────────────── */
  gsap.utils.toArray('.reveal-headline').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 32,
      opacity: 0,
      duration: 0.85,
      ease: 'power2.out'
    });
  });

  /* ── SECTION REVEAL — GENERIC UP ────────────────────── */
  gsap.utils.toArray('.reveal-up').forEach((el, i) => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      delay: (i % 3) * 0.07,
      ease: 'power2.out'
    });
  });

  /* ── SECTION REVEAL — SCALE IN ──────────────────────── */
  gsap.utils.toArray('.reveal-scale').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, scale: 0.97 },
      {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        scale: 1,
        duration: 0.9,
        ease: 'power2.out'
      }
    );
  });

  /* ── STAGGERED GRID CARDS ────────────────────────────── */
  gsap.utils.toArray('.stagger-group').forEach(group => {
    const children = group.children;
    gsap.from(children, {
      scrollTrigger: {
        trigger: group,
        start: 'top 82%',
        toggleActions: 'play none none none'
      },
      y: 28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power2.out'
    });
  });

  /* ── PROJECT CARDS STAGGER ───────────────────────────── */
  if (document.querySelector('.project-item')) {
    gsap.from('.project-item', {
      scrollTrigger: {
        trigger: '.project-masonry',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      scale: 0.96,
      opacity: 0,
      duration: 0.65,
      stagger: 0.06,
      ease: 'power2.out'
    });
  }

  /* ── PROCESS CARDS SLIDE IN ──────────────────────────── */
  gsap.utils.toArray('.process-phase-card').forEach(card => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        toggleActions: 'play none none none'
      },
      x: -24,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  /* ── PHILOSOPHY IMAGE PARALLAX / REVEAL ──────────────── */
  if (document.querySelector('.philosophy-image-inner')) {
    gsap.from('.philosophy-image-inner', {
      scrollTrigger: {
        trigger: '.philosophy-image',
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      scale: 1.1,
      opacity: 0,
      duration: 1.3,
      ease: 'power2.out'
    });

    gsap.to('.philosophy-image-inner', {
      scrollTrigger: {
        trigger: '.philosophy',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      },
      y: -60,
      ease: 'none'
    });
  }

  /* ── STAT COUNT-UP ───────────────────────────────────── */
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.6,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate() {
              el.textContent = Math.round(el.textContent) + (el.dataset.suffix || '');
            }
          }
        );
      }
    });
  });

  /* ── FEATURED PROJECT IMAGES PARALLAX ───────────────── */
  gsap.utils.toArray('.featured-project-image').forEach(el => {
    const img = el.querySelector('img, .img-placeholder');
    if (!img) return;
    gsap.to(img, {
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2
      },
      y: 40,
      ease: 'none'
    });
  });

  /* Marquee runs via CSS animation — no JS needed */

  /* ── TESTIMONIAL CARDS STAGGER ───────────────────────── */
  if (document.querySelector('.testimonial-card')) {
    gsap.from('.testimonial-card', {
      scrollTrigger: {
        trigger: '.testimonials-track',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power2.out'
    });
  }

  /* ── NICK PHOTO REVEAL ───────────────────────────────── */
  if (document.querySelector('.nick-photo-frame')) {
    gsap.from('.nick-photo-frame', {
      scrollTrigger: {
        trigger: '.nick-intro',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      x: -32,
      opacity: 0,
      duration: 1.0,
      ease: 'power2.out'
    });
  }

  /* ── ABOUT PORTRAIT ─────────────────────────────────── */
  if (document.querySelector('.about-portrait-frame')) {
    gsap.from('.about-portrait-frame', {
      scrollTrigger: {
        trigger: '.about-story',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      duration: 1.1,
      ease: 'power2.out'
    });
  }

  /* ── PRINCIPLES STAGGER ─────────────────────────────── */
  if (document.querySelector('.principle-card')) {
    gsap.from('.principle-card', {
      scrollTrigger: {
        trigger: '.principles-grid',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power2.out'
    });
  }

  /* ── SERVICE CARDS ──────────────────────────────────── */
  if (document.querySelector('.service-card')) {
    gsap.from('.service-card', {
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 20,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }
}

/* ─────────────────────────────────────────────────────────
   NAVIGATION — SCROLL BEHAVIOR
───────────────────────────────────────────────────────── */
(function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const hasHero = document.querySelector('.hero-placeholder');

  function updateNav() {
    const scrolled = window.scrollY > 40;
    nav.classList.toggle('nav-solid', scrolled);
    nav.classList.toggle('nav-transparent', !scrolled);
  }

  // On pages without hero, start solid
  if (!hasHero) {
    nav.classList.add('nav-solid');
    nav.classList.remove('nav-transparent');
  } else {
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }
})();

/* ─────────────────────────────────────────────────────────
   MOBILE MENU
───────────────────────────────────────────────────────── */
(function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-mobile');
  if (!toggle || !menu) return;

  let isOpen = false;

  toggle.addEventListener('click', () => {
    isOpen = !isOpen;
    toggle.classList.toggle('open', isOpen);
    menu.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  menu.querySelectorAll('.nav-mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false;
      toggle.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) {
      isOpen = false;
      toggle.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
})();

/* ─────────────────────────────────────────────────────────
   FAQ ACCORDION
───────────────────────────────────────────────────────── */
(function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      items.forEach(i => {
        i.classList.remove('open');
        const a = i.querySelector('.faq-answer');
        if (a) a.style.height = '0';
      });

      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        const inner = answer.querySelector('.faq-answer-inner');
        answer.style.height = inner ? inner.offsetHeight + 'px' : 'auto';
      }
    });

    // Accessibility
    question.setAttribute('role', 'button');
    question.setAttribute('aria-expanded', 'false');
    question.setAttribute('tabindex', '0');
    question.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        question.click();
      }
    });
  });
})();

/* ─────────────────────────────────────────────────────────
   PROJECT FILTER (work page)
───────────────────────────────────────────────────────── */
(function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.project-item');
  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter items
      items.forEach(item => {
        const category = item.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          item.style.display = '';
          gsap && gsap.fromTo(item, { opacity: 0, y: 16 }, {
            opacity: 1, y: 0, duration: 0.45, ease: 'power2.out'
          });
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
})();

/* ─────────────────────────────────────────────────────────
   CONTACT FORM — BASIC VALIDATION
───────────────────────────────────────────────────────── */
(function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const requiredFields = form.querySelectorAll('[required]');
    let valid = true;

    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#C0392B';
        field.addEventListener('input', () => {
          field.style.borderColor = '';
        }, { once: true });
      }
    });

    if (valid) {
      // Replace with your form handler endpoint
      // Example: Netlify forms, Formspree, EmailJS
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        form.innerHTML = `
          <div style="text-align:center; padding: 64px 32px;">
            <div style="font-family: var(--font-serif); font-size: 32px; font-weight: 300; color: var(--deep-olive); margin-bottom: 16px;">
              Thank you.
            </div>
            <p style="color: rgba(42,42,36,0.65); font-size: 15px; line-height: 1.75;">
              Nick will be in touch within one business day. The first conversation costs nothing.
            </p>
          </div>
        `;
      }, 800);
    }
  });
})();

/* ─────────────────────────────────────────────────────────
   ACTIVE NAV LINK HIGHLIGHT
───────────────────────────────────────────────────────── */
(function highlightCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === path || (path === '' && href === 'index.html'))) {
      link.style.color = 'var(--harvest)';
    }
  });
})();
