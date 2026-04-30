# Oak Leaf Design Build — Website

**Client:** Nick Durrie, Oak Leaf Design Build  
**Location:** Ann Arbor, Michigan  
**Phone:** 734-249-9882  
**Address:** 1240 Jewett, Ann Arbor, MI 48104

---

## Site Structure

```
site/
├── index.html          Homepage with hero placeholder
├── work.html           Portfolio / project grid
├── process.html        5-phase process + FAQ
├── about.html          Nick's story, principles, sustainability
├── services.html       Residential, commercial, new construction
├── contact.html        Contact form + sidebar
├── 404.html            Error page
├── sitemap.xml         XML sitemap for SEO
├── robots.txt          Search engine directives
├── css/
│   └── main.css        Full design system
└── js/
    └── main.js         GSAP animations + UI interactions
```

---

## Hero Section — Phase 2

The hero section (`#hero` in `index.html`) is a **placeholder** waiting for the 3D scroll animation.

**To build the hero animation:**
1. Run `/image-generator` to create the 5-stage frame sequence
2. Run `/3d-animation-creator` to assemble the scroll-driven canvas animation
3. Replace `.hero-canvas-area` with the canvas element

**Hero spec:**
- 5 stages: Finished house → Blueprint → Ground break → Build → Reveal
- 400vh scroll-pinned section
- Text overlays at bottom-left (From Concept / To Procurement / Through Building / Into Finishes / And Home)
- Script font: Pinyon Script (confirm with Lukas)

The comment block in `index.html` contains the full technical spec.

---

## Tech Stack

- **HTML/CSS/JS** — no framework dependency
- **GSAP 3.12** + ScrollTrigger — loaded from cdnjs CDN
- **Google Fonts** — Cormorant Garamond + DM Sans
- **Schema.org JSON-LD** — on every page

---

## Design System

| Token | Value | Use |
|-------|-------|-----|
| Deep Olive | `#2C3A1E` | Primary, nav, headlines |
| Charcoal | `#1A1F14` | Near-black, footer, dark sections |
| Harvest | `#6B7A2A` | CTA buttons, accents |
| Bronze | `#8B7355` | Labels, dividers |
| Limestone | `#E8E0D0` | Light text on dark, borders |
| Parchment | `#F5F1EA` | Page background, card fills |
| Ink | `#2A2A24` | Body text |

**Fonts:** Cormorant Garamond (headings) / DM Sans (body)  
**Buttons:** Sharp corners, sliding-door hover fill from left  
**Images needed:** See [Editor Notes in sitemap.html] for photography requirements

---

## Before Launch

- [ ] Replace CSS gradient placeholders with actual project photography
- [ ] Add Nick Durrie portrait photo
- [ ] Build hero scroll animation (Phase 2)
- [ ] Connect contact form (Netlify / Formspree / EmailJS)
- [ ] Add Google Maps embed to contact page
- [ ] Update Google Business Profile NAP to match site
- [ ] Add favicon / apple-touch-icon
- [ ] Add Open Graph images (1200x630 per page)
- [ ] Set up 301 redirect from old staging URL

---

## Deployment

**Recommended: Netlify (free tier)**

1. Drag the `site/` folder to [netlify.com/drop](https://netlify.com/drop)
2. Set custom domain: `oakleafdesignbuild.com`
3. Enable HTTPS (automatic with Netlify)
4. For form handling: add `netlify` attribute to `<form>` tag

**Alternative: Vercel**

```bash
npm i -g vercel
cd site/
vercel --prod
```

---

## Form Endpoints

The contact form in `contact.html` needs an action endpoint. Options:

**Netlify (recommended if hosting on Netlify):**
```html
<form class="contact-form" netlify data-netlify="true" name="contact">
```

**Formspree:**
```html
<form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**EmailJS:** See `js/main.js` comment block in `initContactForm()`.

---

## Phase 2 Checklist

- [ ] `/image-generator` — generate 3D frame sequence for hero
- [ ] `/3d-animation-creator` — build scroll-driven canvas animation
- [ ] Individual project case study pages (`/work/manor-drive`, etc.)
- [ ] Blog for SEO content strategy (follow Meadowlark model)
- [ ] Service-specific landing pages for local SEO
- [ ] Testimonials page

---

*Built April 2026. Designer: Lukas Krzeminski.*
