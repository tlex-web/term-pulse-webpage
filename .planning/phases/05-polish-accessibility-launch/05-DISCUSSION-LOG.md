# Phase 5: Polish, Accessibility & Launch - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-04
**Phase:** 05-polish-accessibility-launch
**Areas discussed:** Scroll animation style, SEO & social sharing, Deployment & go-live, Reduced motion & a11y approach

---

## Scroll Animation Style

### Reveal Effect

| Option | Description | Selected |
|--------|-------------|----------|
| Fade up | Sections fade in while sliding up ~20-30px. Subtle, widely used on landing pages. | ✓ |
| Fade in only | Pure opacity transition, no movement. Minimal and elegant but less dynamic. | |
| Slide from sides | Alternating left/right slides per section. More dramatic but risks feeling busy. | |

**User's choice:** Fade up
**Notes:** None

### Child Stagger

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, stagger children | Feature cards, how-it-works steps, FAQ items animate in sequence (50-100ms delay). | ✓ |
| No, section as a whole | Entire section fades in at once. Simpler, faster perceived load. | |
| Stagger on key sections only | Stagger feature cards and how-it-works steps, but fade other sections as a whole. | |

**User's choice:** Yes, stagger children
**Notes:** None

### Animation Timing

| Option | Description | Selected |
|--------|-------------|----------|
| Gentle & slow | 500-700ms duration, ease-out curve. Matches warm, calm tone. | ✓ |
| Quick & snappy | 300-400ms duration, spring easing. More modern/tech feel. | |
| You decide | Claude picks based on warm aesthetic. | |

**User's choice:** Gentle & slow
**Notes:** None

---

## SEO & Social Sharing

### Open Graph Image

| Option | Description | Selected |
|--------|-------------|----------|
| Auto-generated with Next.js | Use next/og to create branded card with TermPulse name, tagline, terracotta gradient. | ✓ |
| Static designed image | Pre-made OG image (1200x630). Manual updates needed. | |
| App screenshot in frame | Auto-generate OG image with phone mockup. More visual but more complex. | |

**User's choice:** Auto-generated with Next.js
**Notes:** None

### Meta Content Focus

| Option | Description | Selected |
|--------|-------------|----------|
| Problem-focused | Title: "TermPulse — Learn to Estimate Time Accurately". Description highlights estimation feedback loop. | ✓ |
| Product-focused | Title: "TermPulse — Weekly Planner for Students". Description highlights features. | |
| Action-focused | Title: "TermPulse — Plan Smarter, Study Better". Description emphasizes trying the app. | |

**User's choice:** Problem-focused
**Notes:** None

### Structured Data

| Option | Description | Selected |
|--------|-------------|----------|
| Basic SoftwareApplication schema | JSON-LD markup for SoftwareApplication. Helps Google understand it's an app page. | ✓ |
| Skip structured data | Not critical for a landing page. Meta tags and OG are sufficient. | |
| You decide | Claude picks based on SEO best practices. | |

**User's choice:** Basic SoftwareApplication schema
**Notes:** None

---

## Deployment & Go-Live

### Domain

| Option | Description | Selected |
|--------|-------------|----------|
| Default Vercel URL for now | Ship on yourproject.vercel.app. Custom domain later. | |
| Custom domain ready | Already own a domain, configure during this phase. | |
| Buy domain during this phase | Purchase and set up a custom domain as part of launch. | ✓ |

**User's choice:** Buy domain during this phase
**Notes:** User wants Claude to suggest domain name options.

### API Key Management

| Option | Description | Selected |
|--------|-------------|----------|
| Environment variable | Store as NEXT_PUBLIC_WEB3FORMS_KEY in Vercel env vars. | ✓ |
| Hardcoded in constants | Embed in code (public-facing key, not secret). Simpler. | |
| You decide | Claude picks based on best practices. | |

**User's choice:** Environment variable
**Notes:** None

### Pre-Launch Checklist

| Option | Description | Selected |
|--------|-------------|----------|
| Just ship it | Requirements cover everything. No extra ceremony. | ✓ |
| Analytics setup | Add Vercel Analytics (free tier) before launch. | |
| Custom 404 page | Branded 404 page for bad URLs. | |

**User's choice:** Just ship it
**Notes:** None

---

## Reduced Motion & Accessibility

### Reduced Motion Handling

| Option | Description | Selected |
|--------|-------------|----------|
| Disable all animations | Skip all scroll reveals and transitions. Content appears instantly. | ✓ |
| Reduce to fade only | Keep subtle opacity fades but remove all movement. | |
| You decide | Claude picks following WCAG best practices. | |

**User's choice:** Disable all animations
**Notes:** None

### Accessibility Testing

| Option | Description | Selected |
|--------|-------------|----------|
| Automated + manual keyboard | axe-core/Lighthouse audit + manual keyboard navigation verification. | ✓ |
| Automated only | Lighthouse accessibility score + automated contrast checks only. | |
| Full manual audit | Screen reader + keyboard + automated tools. Most comprehensive. | |

**User's choice:** Automated + manual keyboard
**Notes:** None

### Alt Text Approach

| Option | Description | Selected |
|--------|-------------|----------|
| Descriptive | Specific alt text describing what each screenshot shows. | ✓ |
| Minimal labels | Short labels like "TermPulse app screenshot". | |
| You decide | Claude writes appropriate alt text per screenshot. | |

**User's choice:** Descriptive
**Notes:** None

---

## Claude's Discretion

- Exact scroll trigger threshold and rootMargin values
- Motion animation easing curve specifics
- OG image layout and typography details
- JSON-LD schema field values beyond type
- Lighthouse optimization techniques
- Specific domain name suggestions

## Deferred Ideas

None — discussion stayed within phase scope
