---
phase: 01-foundation-design-system
plan: 01
subsystem: ui
tags: [nextjs, tailwind-v4, typescript, inter-font, design-tokens]

# Dependency graph
requires: []
provides:
  - "Next.js 15 project scaffold with App Router and TypeScript"
  - "Tailwind v4 terracotta theme tokens (10 colors, 3 radii, 3 shadows)"
  - "Inter font wired via next/font with @theme inline"
  - "cn() className merging utility (clsx + tailwind-merge)"
  - "TypeScript content interfaces (Feature, HowItWorksStep, NavItem, FAQItem, SocialProofItem, FormFieldOption)"
affects: [01-02, 02, 03, 04, 05]

# Tech tracking
tech-stack:
  added: [next@15.5.14, react@19.1.0, tailwindcss@4, lucide-react, clsx, tailwind-merge]
  patterns: [tailwind-v4-css-theme, next-font-variable-wiring, cn-utility]

key-files:
  created:
    - src/app/globals.css
    - src/app/layout.tsx
    - src/app/page.tsx
    - src/lib/utils.ts
    - src/lib/types.ts
    - package.json
    - tsconfig.json
    - next.config.ts
    - eslint.config.mjs
    - postcss.config.mjs
  modified: []

key-decisions:
  - "Used @theme inline for font-sans to reference runtime CSS variable from next/font"
  - "Did not clear default Tailwind colors with --color-*: initial to preserve bg-white, text-black utilities"
  - "Scaffolded via temp directory due to existing files in project root"

patterns-established:
  - "Tailwind v4 @theme directive for all design tokens (no tailwind.config.ts)"
  - "@theme inline for runtime CSS variable references (next/font)"
  - "cn() utility for conditional className merging"
  - "TypeScript interfaces in src/lib/types.ts for content structures"

requirements-completed: [TECH-01, VIS-01, VIS-02]

# Metrics
duration: 5min
completed: 2026-04-03
---

# Phase 01 Plan 01: Project Scaffold & Design System Summary

**Next.js 15 project with Tailwind v4 terracotta theme tokens, Inter font, cn() utility, and 6 TypeScript content interfaces**

## Performance

- **Duration:** 5 min
- **Started:** 2026-04-03T00:19:38Z
- **Completed:** 2026-04-03T00:25:14Z
- **Tasks:** 2
- **Files modified:** 16

## Accomplishments
- Scaffolded Next.js 15.5.14 with App Router, TypeScript, Tailwind CSS v4, and src/ directory
- Configured complete terracotta design system in globals.css via @theme (10 colors, 3 radii, 3 shadows)
- Wired Inter font via next/font with @theme inline pattern for proper Tailwind integration
- Created cn() utility and 6 TypeScript content interfaces for all page sections

## Task Commits

Each task was committed atomically:

1. **Task 1: Scaffold Next.js 15 project and install dependencies** - `adaed51` (feat)
2. **Task 2: Configure Tailwind v4 theme, Inter font, layout, utilities, and types** - `277efb9` (feat)

## Files Created/Modified
- `package.json` - Project config with Next.js 15, lucide-react, clsx, tailwind-merge
- `src/app/globals.css` - Tailwind v4 @theme with all terracotta design tokens
- `src/app/layout.tsx` - Root layout with Inter font, metadata, and globals.css import
- `src/app/page.tsx` - Minimal placeholder using bg-cream and text-brown utilities
- `src/lib/utils.ts` - cn() className merging utility (clsx + tailwind-merge)
- `src/lib/types.ts` - Feature, HowItWorksStep, NavItem, FAQItem, SocialProofItem, FormFieldOption interfaces
- `tsconfig.json` - TypeScript config with @/* path alias
- `next.config.ts` - Next.js configuration
- `eslint.config.mjs` - ESLint with next/core-web-vitals
- `postcss.config.mjs` - PostCSS with @tailwindcss/postcss

## Decisions Made
- Used `@theme inline` (not plain `@theme`) for `--font-sans` because it references a CSS variable set at runtime by next/font -- without inline, Inter would not apply
- Did not use `--color-*: initial` to clear Tailwind defaults, preserving bg-white, text-black utilities alongside custom tokens
- Scaffolded in temp directory and copied files over since create-next-app rejects non-empty directories

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
- create-next-app refused to scaffold in non-empty directory (CLAUDE.md and .planning/ existed). Resolved by scaffolding in temp directory and copying files, as anticipated in the plan.

## User Setup Required

None - no external service configuration required.

## Known Stubs

None - page.tsx contains a minimal placeholder with real theme utilities applied, which is the intended output of this foundation plan.

## Next Phase Readiness
- All theme tokens available as Tailwind utilities (bg-cream, text-terracotta, rounded-md, shadow-lg, etc.)
- Inter font loads and applies via font-sans
- cn() utility ready for component conditional styling
- TypeScript interfaces ready for content data structures
- Build and lint pass cleanly

## Self-Check: PASSED

- All 10 key files verified present on disk
- Commit adaed51 (Task 1) verified in git log
- Commit 277efb9 (Task 2) verified in git log

---
*Phase: 01-foundation-design-system*
*Completed: 2026-04-03*
