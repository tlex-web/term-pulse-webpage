# Phase 5: Polish, Accessibility & Launch - Context

**Gathered:** 2026-04-04
**Status:** Ready for planning

<domain>
## Phase Boundary

Make the page fast, accessible, discoverable via social sharing, and live on Vercel. Add scroll reveal animations to content sections, audit and fix WCAG AA compliance (contrast, alt text, keyboard navigation, focus indicators), add SEO metadata with Open Graph support, optimize for static generation and Lighthouse 90+ performance, and deploy to Vercel with custom domain setup.

</domain>

<decisions>
## Implementation Decisions

### Scroll Animation Style
- **D-01:** Sections reveal on scroll with fade-up effect (opacity 0→1 + translateY ~20-30px upward)
- **D-02:** Child elements within sections stagger their entrance (50-100ms delay between items) — applies to feature cards, how-it-works steps, FAQ items
- **D-03:** Gentle timing: 500-700ms duration with ease-out curve. Sections trigger when ~20% visible in viewport
- **D-04:** Use Motion library (motion/react) for scroll-triggered animations — already in project stack

### Reduced Motion
- **D-05:** When prefers-reduced-motion is set, disable ALL animations entirely — content appears instantly with no transitions
- **D-06:** Implemented via Motion's built-in reduced motion support or a media query wrapper

### SEO & Social Sharing
- **D-07:** Page title follows problem-focused framing: "TermPulse — Learn to Estimate Time Accurately"
- **D-08:** Meta description highlights the estimation feedback loop for students
- **D-09:** Open Graph image auto-generated using Next.js OG image generation (next/og) — branded card with TermPulse name, tagline, and terracotta gradient
- **D-10:** Add JSON-LD structured data with SoftwareApplication schema type
- **D-11:** Use Next.js App Router Metadata API for all meta tags (no third-party SEO library)

### Accessibility
- **D-12:** All text must meet WCAG AA contrast ratio (4.5:1 minimum) — verify terracotta-on-cream and focus ring contrast (flagged in Phase 1 D-32)
- **D-13:** All app screenshots get descriptive alt text explaining what the screen shows (e.g., "TermPulse weekly planner view showing tasks scheduled across Monday to Friday")
- **D-14:** Full keyboard navigation verification with visible terracotta focus indicators on all interactive elements
- **D-15:** Testing approach: automated axe-core/Lighthouse accessibility audit + manual keyboard navigation walkthrough

### Performance & SSG
- **D-16:** Page uses Next.js static generation (SSG) — no server-side rendering needed for a landing page
- **D-17:** Target Lighthouse performance score 90+ on mobile
- **D-18:** Optimize images via next/image (already in use) — ensure proper sizing, lazy loading on non-hero images, priority on hero

### Deployment & Go-Live
- **D-19:** Deploy to Vercel with automatic deploys from GitHub repository
- **D-20:** Web3Forms API key stored as NEXT_PUBLIC_WEB3FORMS_KEY environment variable in Vercel (not hardcoded)
- **D-21:** Custom domain — user will purchase domain; Claude suggests domain name options; Vercel custom domain DNS configuration documented
- **D-22:** No extra launch ceremony beyond requirements — SSG, Lighthouse 90+, WCAG AA, meta tags covers it

### Claude's Discretion
- Exact scroll trigger threshold and rootMargin values
- Motion animation easing curve specifics
- OG image layout and typography details
- JSON-LD schema field values beyond type
- Lighthouse optimization techniques (code splitting, font preloading, etc.)
- Specific domain name suggestions for the user to consider

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Vision, constraints, visual identity, tech decisions
- `.planning/REQUIREMENTS.md` — All v1 requirements with IDs (Phase 5: ANIM-01, ANIM-02, A11Y-01, A11Y-02, A11Y-03, TECH-02, TECH-03, TECH-04, TECH-05)
- `.planning/ROADMAP.md` — Phase details, success criteria, dependency chain

### Prior Phase Decisions
- `.planning/phases/01-foundation-design-system/01-CONTEXT.md` — D-05 (cream background), D-06 (warm brown text), D-30 (200-300ms transitions), D-32 (terracotta focus ring — needs contrast verification)
- `.planning/phases/03-navigation-interactive-sections/03-CONTEXT.md` — CSS scroll-snap carousel, CSS transitions for existing animations
- `.planning/phases/04-signup-form-integration/04-CONTEXT.md` — Form accessibility (labels, ARIA attributes) already implemented

### Technology
- `package.json` — Current dependencies including motion, react-hook-form, zod, lucide-react
- `src/app/globals.css` — Tailwind v4 theme configuration with terracotta palette tokens
- `src/app/layout.tsx` — App layout with Inter font and metadata setup point

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/Section.tsx` — Section wrapper with alternating backgrounds; add scroll reveal animation wrapper here
- `src/components/FeaturesSection.tsx` — Feature cards that need staggered entrance animation
- `src/components/HowItWorksSection.tsx` — Steps that need staggered entrance animation
- `src/components/FAQSection.tsx` / `FAQItem.tsx` — FAQ items for stagger animation
- `src/components/PhoneMockup.tsx` — Screenshot component needing descriptive alt text
- `src/components/ScreenshotSection.tsx` — Gallery section with screenshots needing alt text
- `src/components/SignupSection.tsx` — Form section (accessibility already addressed in Phase 4)
- `src/app/layout.tsx` — Entry point for metadata configuration

### Established Patterns
- Tailwind v4 with @theme inline configuration (no tailwind.config.ts)
- All page copy centralized in `src/lib/constants.ts` — alt text should follow this pattern
- Server components by default; `"use client"` where needed (animations will require client components)
- Flat components/ directory structure

### Integration Points
- `src/app/layout.tsx` — Add Metadata API exports for SEO
- `src/app/page.tsx` — Thin composition layer importing section components; animation wrappers integrate here or in individual sections
- `src/app/globals.css` — Add prefers-reduced-motion media query if needed beyond Motion library defaults
- Vercel project configuration — environment variables, custom domain DNS

</code_context>

<specifics>
## Specific Ideas

- Domain name suggestions needed — Claude will propose options based on TermPulse branding for user to purchase
- OG image should feel warm and on-brand with terracotta gradient, not generic/corporate
- Scroll animations should feel calm and warm, matching the encouraging tone of the page — not flashy or tech-startup aggressive

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 05-polish-accessibility-launch*
*Context gathered: 2026-04-04*
