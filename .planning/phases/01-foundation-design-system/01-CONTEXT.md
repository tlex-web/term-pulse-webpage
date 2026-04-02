# Phase 1: Foundation & Design System - Context

**Gathered:** 2026-04-03
**Status:** Ready for planning

<domain>
## Phase Boundary

Establish the Next.js project scaffold, terracotta Tailwind theme derived from the live TermPulse app, shared UI primitives (Container, Button, Section, Card, Badge), a content constants file with real draft copy, and responsive foundation supporting 320px to 1920px+. This phase delivers the visual identity and component foundation that every subsequent phase builds on.

</domain>

<decisions>
## Implementation Decisions

### Color Palette & Theming
- **D-01:** Extract the terracotta seed color from the live app at term-pulse.web.app and build the palette from it
- **D-02:** Palette approach: terracotta primary + warm neutrals (no contrasting accent colors)
- **D-03:** Light mode only — no dark mode support (DARK-01 is v2 requirement)
- **D-04:** CTA buttons use a darker/richer shade of terracotta for visual hierarchy
- **D-05:** Page background is warm cream/off-white (not pure white)
- **D-06:** Body text is warm dark brown (not pure black) — must meet WCAG AA on cream
- **D-07:** Sections use alternating backgrounds (cream and a slightly different warm shade) for visual rhythm
- **D-08:** No specific color exclusions — trust the palette derived from the live app

### Typography & Spacing
- **D-09:** Font: Inter via next/font — single font for entire page
- **D-10:** Headings differentiated by weight/size contrast only (no separate display font)
- **D-11:** Generous, airy whitespace — large section gaps, roomy padding per PROJECT.md vision
- **D-12:** Container max-width: 1200px
- **D-13:** Hero headline: extra-large (48-64px desktop), section headings: medium (28-36px)
- **D-14:** Section headings centered, body/description text left-aligned
- **D-15:** Section descriptions use a lighter/muted text color for visual hierarchy
- **D-16:** Letter-spacing: slightly tight (-0.02em) on headings

### Component Primitives
- **D-17:** Project uses src/ directory structure (src/app/, src/components/, src/lib/)
- **D-18:** Flat components/ directory — no category subfolders unless a component has multiple files
- **D-19:** All components accept optional className prop for Tailwind overrides
- **D-20:** Button: rounded corners with subtle shadow on hover, warm/inviting feel
- **D-21:** Button variants: Primary (filled), Secondary (outlined), Ghost (text only), Icon button
- **D-22:** Button sizing via props: sm, md, lg
- **D-23:** Button supports leftIcon and rightIcon props (React nodes)
- **D-24:** Button is polymorphic — renders as <a>/<Link> when href is provided, <button> otherwise
- **D-25:** Card: subtle shadow only (no border), consistent with warm aesthetic
- **D-26:** Badge/tag: soft filled pill with light terracotta/warm background, darker text
- **D-27:** Section wrapper: consistent vertical padding, alternating background support, centered heading slot
- **D-28:** No decorative elements on sections (gradients, patterns) — clean solid backgrounds only
- **D-29:** Consistent border-radius scale: moderate (8-12px cards, 12-16px buttons), defined as sm/md/lg tokens
- **D-30:** Hover/interaction effects: subtle and smooth (200-300ms transitions, gentle color shifts)
- **D-31:** Icon sizing: consistent theme tokens (sm=16, md=20, lg=24) with terracotta/muted colors
- **D-32:** Focus indicators: terracotta-colored ring (on-brand, verify contrast in Phase 5)
- **D-33:** Responsive breakpoints: Tailwind defaults (sm:640, md:768, lg:1024, xl:1280, 2xl:1536)
- **D-34:** Size variants via props (e.g., Button size="sm|md|lg", Card padding="compact|default")
- **D-35:** Design system documentation lives in the code/Tailwind config — no separate design doc

### Content Constants
- **D-36:** Single lib/constants.ts file with grouped named exports (HERO_CONTENT, FEATURES, HOW_IT_WORKS, FAQ, NAV_ITEMS, etc.)
- **D-37:** TypeScript types in a separate lib/types.ts file
- **D-38:** Real draft copy written by Claude in warm & encouraging tone ("You're not bad at planning — you just don't have feedback yet")
- **D-39:** Feature entries include lucide-react icon name identifiers
- **D-40:** Constants include all metadata: external URLs (term-pulse.web.app), contact info, app version stats, social proof numbers
- **D-41:** Navigation items (section anchor links with labels) included in constants
- **D-42:** FAQ Q&A pairs included now (ready for Phase 3 accordion)
- **D-43:** Form field config (platform options, field labels, validation messages) included now (ready for Phase 4)
- **D-44:** 3 feature items: estimation feedback loop, weekly planner, time tracking
- **D-45:** 4 "How it works" steps: Estimate -> Track -> Learn -> Improve
- **D-46:** Social proof as simplified messaging ("11 releases shipped", "28,000+ lines of code") — not raw technical stats

### Claude's Discretion
- No areas explicitly deferred to Claude's discretion — all discussed areas received specific decisions

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

No external specs — requirements fully captured in decisions above and in project-level files:

### Project Context
- `.planning/PROJECT.md` — Vision, constraints, visual identity, tech decisions
- `.planning/REQUIREMENTS.md` — All v1 requirements with IDs (Phase 1: TECH-01, VIS-01, VIS-02, VIS-03, VIS-04)
- `.planning/ROADMAP.md` — Phase details, success criteria, dependency chain

### Live Reference
- `https://term-pulse.web.app` — Live TermPulse web app (extract terracotta color palette from here)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — project is greenfield (only CLAUDE.md and .planning/ exist)

### Established Patterns
- None — Phase 1 establishes all patterns

### Integration Points
- CLAUDE.md technology stack section defines the full dependency list (Next.js 15, Tailwind CSS 4, Motion 12, react-hook-form 7, Zod 4, lucide-react, Web3Forms)
- Tailwind CSS v4 uses CSS-native config via `@theme` directive — no tailwind.config.ts

</code_context>

<specifics>
## Specific Ideas

- No specific external references — build from the warm, personal, student-friendly aesthetic described in PROJECT.md
- Palette derived from live app ensures brand consistency with the Flutter app

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-foundation-design-system*
*Context gathered: 2026-04-03*
