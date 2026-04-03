# Phase 2: Static Content Sections - Context

**Gathered:** 2026-04-03
**Status:** Ready for planning

<domain>
## Phase Boundary

Build the core static content sections of the landing page: hero with app screenshot mockup, social proof stats bar, feature highlight cards with real icons, step-by-step "how it works" flow with connectors, footer with branding and links, and secondary CTA. This phase turns the Phase 1 prototype/showcase page into production-ready content sections.

</domain>

<decisions>
## Implementation Decisions

### Hero Section
- **D-01:** Split layout — text (headline, subheadline, CTAs) on left, app screenshot in phone mockup on right
- **D-02:** Phone frame mockup style — screenshot displayed inside a minimal phone bezel/frame to communicate "mobile app"
- **D-03:** Mobile responsive: stacks to text first, mockup below on small screens (keeps CTAs above the fold)
- **D-04:** Placeholder before real screenshots: wireframe illustration inside the phone frame suggesting an app screen
- **D-05:** Primary CTA is filled Button (existing primary variant), secondary CTA ("Try TermPulse on the web") uses outlined Button (existing secondary variant)

### Feature Cards
- **D-06:** Lucide icons rendered inside terracotta-tinted circle backgrounds (icon name strings mapped to actual lucide-react components)
- **D-07:** 3-column grid on desktop (existing layout), stacking to 1-column on mobile. Uses existing Card component
- **D-08:** Keep existing Card shadow/hover behavior from Phase 1

### How It Works
- **D-09:** Horizontal steps with connectors on desktop — 4 steps in a row with dotted lines and small chevron arrows between them
- **D-10:** Connector style: dotted/dashed line with arrow, terracotta-muted color, lightweight
- **D-11:** Each step keeps the numbered circle (existing), title, and description
- **D-12:** Mobile: stacks vertically with a vertical dotted line connector between steps

### Social Proof
- **D-13:** Stats bar positioned between hero and features section (current placement), on secondary background
- **D-14:** Horizontal row of stats with visual separators, centered layout

### Footer
- **D-15:** Simple single-row layout — left: logo/tagline ("Built by a student, for students"), right: links (web app, privacy note) and copyright
- **D-16:** Footer includes a small secondary-style CTA button linking to #signup to catch visitors who scroll all the way down
- **D-17:** Footer uses the existing FOOTER constants from lib/constants.ts

### Claude's Discretion
- Icon-to-component mapping approach (dynamic lookup vs explicit imports)
- Exact phone frame bezel styling and proportions
- Connector arrow/line implementation details (CSS borders, SVG, or pseudo-elements)
- Wireframe illustration approach for hero placeholder

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Vision, constraints, visual identity, tech decisions
- `.planning/REQUIREMENTS.md` — All v1 requirements with IDs (Phase 2: HERO-01, HERO-02, HERO-03, FEAT-01, FEAT-02, HOW-01, HOW-02, FOOT-01, PROOF-01, CTA-01)
- `.planning/ROADMAP.md` — Phase details, success criteria, dependency chain

### Prior Phase Context
- `.planning/phases/01-foundation-design-system/01-CONTEXT.md` — Design system decisions (palette, typography, component primitives, constants structure)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/Section.tsx` — Section wrapper with `primary`/`secondary` background variants and Container
- `src/components/Card.tsx` — Card with `compact`/`default` padding, shadow, hover effect
- `src/components/Button.tsx` — Polymorphic button with primary/secondary/ghost variants and sm/md/lg sizes
- `src/components/Badge.tsx` — Pill-style badge component
- `src/components/Container.tsx` — Max-width container wrapper
- `src/lib/constants.ts` — All content already defined (HERO_CONTENT, FEATURES, HOW_IT_WORKS, SOCIAL_PROOF, FOOTER, etc.)
- `src/lib/types.ts` — TypeScript types for all content structures
- `src/lib/utils.ts` — `cn()` utility for className merging

### Established Patterns
- Alternating section backgrounds (cream/cream-dark) via Section `background` prop
- Content from constants, no hardcoded text in components
- Tailwind utility classes with `cn()` for conditional styling
- Custom color tokens: `text-brown`, `text-brown-muted`, `text-terracotta`, `bg-cream`, `bg-cream-dark`, `bg-terracotta-dark`

### Integration Points
- `src/app/page.tsx` currently has prototype sections that need to be replaced with production components
- Feature icons stored as string names in constants — need a mapping mechanism to render lucide-react components
- The showcase/demo sections at the bottom of page.tsx should be removed when production sections are built

</code_context>

<specifics>
## Specific Ideas

- Phone mockup wireframe illustration as hero placeholder until real screenshots are provided
- Dotted connectors between how-it-works steps should feel subtle and warm, not clinical
- Footer CTA provides a final conversion opportunity for scroll-through visitors

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 02-static-content-sections*
*Context gathered: 2026-04-03*
