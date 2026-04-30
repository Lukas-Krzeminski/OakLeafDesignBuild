# Phase 3: Website Build Brief — Oak Leaf Design Build

## Master Document — New Site

---

## Design Direction

### Color Palette

The existing brand uses olive green (#445810) as its accent/link color — this IS the brand identity (Oak Leaf). The blues are generic and do not differentiate. The new palette refinement:

| Role | Color | Hex | Rationale |
|------|-------|-----|-----------|
| **Primary (Deep Olive)** | Deep Forest | `#2C3A1E` | Richer, more sophisticated than current olive. Architectural, natural. |
| **Secondary (Warm Stone)** | Limestone | `#E8E0D0` | Warm off-white. Pairs beautifully with deep olive. Natural, premium. |
| **Accent (Aged Bronze)** | Bronze | `#8B7355` | Warm metallic tone. Used for hover states, dividers, icon strokes. |
| **Dark (Near Black)** | Charcoal | `#1A1F14` | Almost-black with green undertone. Headlines, dark sections. |
| **Light (Parchment)** | Parchment | `#F5F1EA` | Backgrounds, card fills. Warm white with paper quality. |
| **CTA (Olive Gold)** | Harvest | `#6B7A2A` | Button fills. Olive-gold — energetic but still organic. |
| **Text** | Ink | `#2A2A24` | Body text. Warm dark, not pure black. |

**What to AVOID:**
- The current #5AA9CE blue — it looks like a generic contractor
- Pure black (#000000) backgrounds — use #1A1F14 instead
- High saturation colors that clash with nature palette
- Flat design with no texture — use paper/linen textures subtly

### Typography Pairing

**Heading Font: Cormorant Garamond**
- Style: Editorial serif, architectural, timeless
- Why: High contrast strokes evoke drafting, architecture, art school. Differentiates from every competitor who uses Inter, Montserrat, or Proxima Nova.
- Weights: 300 (Light Italic for pull quotes), 400 (Regular for subheads), 600 (SemiBold for headlines)
- Source: Google Fonts (free)

**Body Font: DM Sans**
- Style: Humanist sans-serif, clean, warm
- Why: Pairs beautifully with editorial serifs. More approachable than Inter, more refined than Roboto.
- Weights: 300 (Light), 400 (Regular), 500 (Medium for labels)
- Source: Google Fonts (free)

**Accent Font: BenchNine** (optional, existing brand)
- Keep for: Section labels, nav items, capsule text only
- This preserves brand continuity while Cormorant carries the editorial weight

**Type Scale:**
- Display H1: Cormorant Garamond 600, 72–120px
- Section H2: Cormorant Garamond 400, 48–64px
- H3 Subheads: Cormorant Garamond 300 Italic, 28–36px
- Body: DM Sans 400, 17–18px, 1.7 line-height
- Labels/Caps: DM Sans 500, 11–12px, letter-spacing 0.15em
- Quotes: Cormorant Garamond 300 Italic, 24–32px

### Photography / Asset Style Guide

**Direction:** Architectural editorial + intimate documentary
- **Architectural:** Wide-angle, professional, clean — BEFORE and AFTER paired
- **Documentary:** Process shots, material details, hands-on-materials, site work
- **Lifestyle:** Natural light, no staging clichés (no fruit bowls), real living
- **Nick Durrie:** Candid at work, not posed contractor photo
- **Color grade:** Warm, slightly desaturated — film-like, not Instagram-filtered

**What to AVOID:**
- Stock photography of any kind
- Generic "handshake at a desk" business photos
- Over-bright HDR interior shots
- Any photo that looks like it could be any contractor

### Animation Recommendations

**Hero Section — 3D Scroll-Driven Construction Journey:**
- Built using /image-generator (frame generation) + /3d-animation-creator (scroll canvas) — Phase 2
- Pinned scroll section, ~500vh tall — user scrolls but hero stays fixed
- **5-stage video journey scrubbed by scroll position:**
  - Stage 1 (0%): Finished house, golden hour wide shot
  - Stage 2 (20%): House morphs into architectural blueprint on same ground plane
  - Stage 3 (40%): Blueprint dissolves to bare earth + construction site materializes
  - Stage 4 (65%): House rises frame by frame — framing to exterior to roof
  - Stage 5 (100%): Finished house revealed, camera pushes in toward front door. Pin releases.
- **Scroll-triggered text overlays at bottom-left:** "From *Concept*" → "To *Procurement*" → "Through *Building*" → "Into *Finishes*" → "And *Home*"
  - Pre-word: DM Sans caps 13px, white 55% opacity
  - Script word: Pinyon Script 90–120px, white (confirm font with Lukas)
  - Description line: DM Sans 300 15px below, fades in 200ms after script word
  - CTA button only appears at "Home" stage
- Reference video to be provided by Lukas before /image-generator is invoked

**Section Transitions:**
- GSAP ScrollTrigger on every section
- Text: translateY(30px) → 0 + opacity 0→1 on enter
- Images: Slight scale 0.95→1 on enter (feels like "coming into focus")
- Cards: Staggered reveal, 80ms delay between items

**Hover States:**
- Portfolio cards: Image zooms subtly (scale 1→1.05), overlay fades in with project name
- Buttons: Background fills from left (sliding door effect)
- Nav links: Underline draws from left on hover
- Process steps: Slight translateX on hover (feels like stepping forward)

**Micro-interactions:**
- Form field focus: Subtle border glow in olive
- Counter numbers (years, projects): Count-up animation on scroll into view
- Logo: Subtle leaf vein draw-on animation on page load

---

## Site Architecture

### Navigation Structure
```
Oak Leaf Design Build
├── Work              (portfolio — full project case studies)
├── Process           (initiation → development → construction)
├── About             (Nick's story + team + philosophy)
├── Services          (residential / commercial / sustainability)
└── Contact           (schedule consultation)
```

**Secondary Navigation (Footer):**
- Privacy Policy
- Facebook / Instagram links
- Phone / Email

### Pages to Build

#### 1. Home (index.html)
**Purpose:** First impression — cinematic, differentiated, lead-generation entry point
**Conversion Goal:** "Schedule a Consultation" CTA click

**Section Architecture:**
1. **Nav** — transparent overlay on hero, scrolls to solid on scroll
2. **Hero (Scroll-Pinned, 500vh)** — 3D construction journey animation (house → blueprint → construction → reveal)
3. **Work Marquee** — Horizontal scrolling strip of project thumbnails (teaser)
4. **Philosophy Statement** — "We build for decades, not fashion." editorial section
5. **Services Overview** — 3-column: Residential / Commercial / Sustainability
6. **Featured Projects** — 2–3 full-bleed case study cards
7. **Process Teaser** — 3-step visual (Initiate → Design → Build) → links to full Process page
8. **Social Proof** — Testimonials + statistics (40 years in Ann Arbor, 10+ projects shown, LGBT-affirming)
9. **About Nick (brief)** — Portrait + 1 paragraph story → links to full About page
10. **CTA Section** — Dark section: "Ready to begin?" + "Schedule a Consultation" button
11. **Footer** — Address, phone, email, social, copyright

#### 2. Work (work.html)
**Purpose:** Portfolio showcase — builds desire, demonstrates range
**Conversion Goal:** Click through to project → builds trust → contact

**Section Architecture:**
1. **Page Hero** — Category filter bar (All / Residential / Commercial / Kitchens / Additions)
2. **Project Grid** — Masonry-style, hover reveals project name + type
3. **Featured Project** — 1 highlighted project (Manor Drive or Moby's Loft) full-bleed
4. **CTA** — "Have a project in mind?" → Schedule a Consultation

**Project Count:** Start with 10 existing projects, add new photography as available

#### 3. Work/[Project-Name] (project-template.html)
**Purpose:** Deep case study — converts browsers into believers
**Conversion Goal:** Contact after seeing quality of work + story

**Section Architecture:**
1. **Project Hero** — Full-bleed before OR hero image, project title overlay
2. **Project Stats Bar** — Type / Location / Scope / Year (in a clean stat grid)
3. **Project Story** — 2–3 paragraphs of narrative (what the challenge was, how Oak Leaf solved it)
4. **Photo Gallery** — Full-bleed scroll gallery, 8–15 images
5. **Before / After** — Toggle slider (if before photos exist)
6. **Next Project** — Navigation to next/previous project
7. **CTA** — "Inspired? Let's talk about your project."

#### 4. Process (process.html)
**Purpose:** Eliminate fear of the unknown — convert anxious prospects to confident leads
**Conversion Goal:** "Schedule a Consultation" — leads should leave this page ready to call

**Section Architecture:**
1. **Page Hero** — "What to Expect" — headline with supporting image
2. **Process Intro** — "We aim to communicate right from the start" philosophy statement
3. **Phase 1: Initiation** — Visual step, description, cost (NO CHARGE), timeline
4. **Phase 2: Development (Schematic)** — Visual step, description, cost (~$500), what you get
5. **Phase 3: Development (Design Development)** — Cost range ($1,500–$2,500), what changes, who decides
6. **Phase 4: Permit Set** — CAD drawings, cost (~$1,500)
7. **Phase 5: Construction** — ⅓ down, how spontaneous changes work, trusted crew
8. **FAQ Section** — 6–8 common questions answered
9. **Testimonial** — One long-form client story specifically about the process being smooth
10. **CTA** — "Begin the conversation" → Contact

#### 5. About (about.html)
**Purpose:** Build personal trust with Nick, articulate philosophy, affirm values
**Conversion Goal:** Inspires emotional alignment — "these are my people"

**Section Architecture:**
1. **Page Hero** — Photo of Nick at work (candid, site or studio)
2. **Nick's Story** — Full narrative, expanded from current site copy
3. **Philosophy Section** — "Build for decades, not fashion" — 3–4 principles articulated
4. **Background Stats** — Art school → Architecture → Building (visual timeline or stat strip)
5. **Sustainability Ethic** — Section on reuse, waste reduction, natural materials
6. **LGBT-Affirming Statement** — Tasteful, proud, explicit
7. **Ann Arbor Roots** — 40+ years, community connection
8. **Our Team** — If any subcontractors or regular crew are featured
9. **CTA** — "Talk to Nick" → Contact

#### 6. Services (services.html)
**Purpose:** SEO-friendly landing page explaining service categories; helps with local search
**Conversion Goal:** Route visitors to relevant project examples + contact

**Section Architecture:**
1. **Page Hero** — "What We Build"
2. **Residential Remodeling** — Kitchens / Baths / Additions / Full Remodels
3. **Commercial Spaces** — Cafes / Studios / Retail / Hospitality
4. **New Construction** — Custom homes, infill
5. **Sustainability Services** — Reuse, natural materials, green practices
6. **Service Area** — Map or text: Ann Arbor, Ypsilanti, Saline, Chelsea, and SE Michigan
7. **CTA** — "Discuss your project" → Contact

#### 7. Contact (contact.html)
**Purpose:** Convert interested leads to booked consultations
**Conversion Goal:** Form submission or phone call

**Section Architecture:**
1. **Page Hero** — "Let's Begin" — warm, inviting
2. **Contact Methods** — Phone (734-249-9882) / Email / Physical address
3. **Consultation Form** — Fields:
   - Name
   - Email
   - Phone
   - Project type (dropdown: Kitchen / Bath / Addition / Full Remodel / Commercial / Other)
   - Project description (textarea)
   - Timeline (dropdown: ASAP / 3 months / 6 months / 1 year / Just exploring)
   - How did you hear about us?
4. **What Happens Next** — 3 bullet points: "We call within 1 business day" / "Schedule an in-home consultation" / "No charge for initial conversation"
5. **Map** — Google Maps embed: 1240 Jewett, Ann Arbor
6. **FAQ** — 3–4 quick answers to "What does it cost?" "How long does it take?" etc.

---

## Content Framework

### Homepage Headline Options (3 Formulas)

**Option A — Designer-Led Identity:**
> "Ann Arbor's Design-Forward\nConstruction Studio"

*(Positions them as studio, not contractor. Pairs with Cormorant Garamond at large scale.)*

**Option B — Philosophy-Led:**
> "We Build for Decades.\nNot for Fashion."

*(Leads with the design philosophy that makes them unique. Bold, memorable, differentiating.)*

**Option C — Promise-Led:**
> "From the Drawing Board\nto the Final Nail —\nOne Mind, One Vision."

*(Articulates the designer+builder unified advantage. Addresses the main client fear.)*

**Recommendation:** Option A for H1 (identity statement), Option B as a secondary headline in the philosophy section.

### Value Proposition Structure (Homepage)

```
[Identity]    → "Ann Arbor's Design-Forward Construction Studio"
[Proof]       → "40 years. 10+ distinctive projects. One team from sketch to key."
[Differentiator] → "Because Nick is both your architect and your builder, 
                    design decisions can happen on the jobsite — not in a 
                    missed email chain."
[Values]      → Natural materials. Radical transparency. LGBT-affirming.
[CTA]         → "Schedule a Consultation →"
```

### SEO Keyword Targets

Based on competitor domains and Ann Arbor market:
- Primary: `design build Ann Arbor` / `home remodeling Ann Arbor`
- Secondary: `kitchen remodel Ann Arbor` / `bathroom remodel Ann Arbor MI`
- Long-tail: `sustainable home remodeling Ann Arbor` / `architect builder Ann Arbor`
- Commercial: `commercial remodeling Ann Arbor` / `restaurant renovation Ann Arbor`
- Process: `design build process Ann Arbor` / `how much does remodeling cost Ann Arbor`

---

## Conversion Playbook

### Primary Conversion Goal
**Phone call or form submission → In-home consultation booking**

The sale happens at the consultation, not the website. The website's job is to get the phone call.

### Lead Capture Strategy
- **Primary:** Contact form on every page (in footer nav bar as sticky CTA button)
- **Secondary:** Phone number visible in nav bar on all pages
- **Tertiary:** "Schedule a Consultation" in hero, in process page, in every project CTA

### Social Proof Plan

**Testimonials needed (collect before launch):**
- 3–4 full testimonials for homepage rotating carousel
- 1 extended story for Process page ("The process was so smooth...")
- 1–2 per project page if possible

**Awards/Recognition to pursue:**
- Houzz Awards (apply — very achievable)
- GuildQuality rating (Rochman's #1 differentiator — apply immediately)
- NARI (National Association of the Remodeling Industry) membership

**Statistics to display:**
- 40+ Years in Ann Arbor
- 10+ Signature Projects
- Designer + Builder = One Team
- Licensed & Insured (display)

### Trust Signal Checklist
- [ ] Michigan Contractor License number displayed
- [ ] Liability Insurance mentioned
- [ ] Facebook reviews link
- [ ] Houzz profile link + badge
- [ ] Phone number in header (always visible)
- [ ] Physical address with map
- [ ] Response time promise ("We reply within 1 business day")
- [ ] "No charge for initial consultation" stated
- [ ] LGBT-affirming statement visible
