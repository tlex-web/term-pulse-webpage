# Phase 1: Foundation & Design System - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-03
**Phase:** 01-foundation-design-system
**Areas discussed:** Color palette & theming, Typography & spacing, Component primitives, Content constants

---

## Color Palette & Theming

| Option | Description | Selected |
|--------|-------------|----------|
| I'll provide the exact color | User has the seed color value from the Flutter app | |
| Derive from typical terracotta | Claude picks a warm terracotta seed and builds palette | |
| Match from the live app | Reference term-pulse.web.app to extract the color scheme | ✓ |

**User's choice:** Match from the live app
**Notes:** Extract palette from term-pulse.web.app for brand consistency

| Option | Description | Selected |
|--------|-------------|----------|
| Terracotta + warm neutrals | Primary terracotta with warm grays/creams | ✓ |
| Terracotta + complementary accent | Add contrasting accent color (teal/blue) | |
| Full Material 3 tonal palette | Complete M3 tonal palette from seed | |

**User's choice:** Terracotta + warm neutrals

| Option | Description | Selected |
|--------|-------------|----------|
| Light only | Single light theme, dark mode is v2 | ✓ |
| Prepare dark tokens now | Define dark tokens without toggle | |
| Full dark mode | Light/dark toggle now | |

**User's choice:** Light only

| Option | Description | Selected |
|--------|-------------|----------|
| Terracotta primary as CTA | Main terracotta for buttons | |
| Darker/richer terracotta for CTA | Deeper shade for buttons | ✓ |
| You decide | Claude picks | |

**User's choice:** Darker/richer terracotta for CTA

| Option | Description | Selected |
|--------|-------------|----------|
| Warm cream/off-white | Slight warm tint background | ✓ |
| Pure white | Clean #FFFFFF | |
| You decide | Claude picks | |

**User's choice:** Warm cream/off-white

| Option | Description | Selected |
|--------|-------------|----------|
| Warm dark brown | Dark brown/charcoal, not pure black | ✓ |
| Pure black | Standard #000 or near-black | |
| You decide | Claude picks | |

**User's choice:** Warm dark brown

| Option | Description | Selected |
|--------|-------------|----------|
| No specific preferences | Trust derived palette | ✓ |
| Avoid cool tones | Keep entire palette warm | |
| Include a green for success | Warm green for success states | |

**User's choice:** No specific preferences

| Option | Description | Selected |
|--------|-------------|----------|
| Alternating backgrounds | Cream and light terracotta tint alternate | ✓ |
| Single background + dividers | One color with spacing/lines | |
| You decide | Claude picks | |

**User's choice:** Alternating backgrounds

---

## Typography & Spacing

| Option | Description | Selected |
|--------|-------------|----------|
| Inter | Clean, modern sans-serif via next/font | ✓ |
| Plus Jakarta Sans | Softer/rounder, warmer personality | |
| Match the app's font | Use Flutter app's font | |

**User's choice:** Inter

| Option | Description | Selected |
|--------|-------------|----------|
| Same font, weight contrast | Inter everywhere, bold/semibold for headings | ✓ |
| Separate display font | Different font for headings | |
| You decide | Claude picks | |

**User's choice:** Same font, weight contrast

| Option | Description | Selected |
|--------|-------------|----------|
| Generous, airy | Large section gaps, roomy padding | ✓ |
| Moderate, balanced | Standard spacing | |
| Compact, content-dense | Tighter spacing | |

**User's choice:** Generous, airy

| Option | Description | Selected |
|--------|-------------|----------|
| 1200px | Standard landing page width | ✓ |
| 1024px (narrower) | More focused reading | |
| 1440px (wider) | More screen real estate | |

**User's choice:** 1200px

| Option | Description | Selected |
|--------|-------------|----------|
| Big hero, standard sections | Hero 48-64px, sections 28-36px | ✓ |
| Uniform scale | Similar sizes throughout | |
| You decide | Claude builds type scale | |

**User's choice:** Big hero, standard sections

| Option | Description | Selected |
|--------|-------------|----------|
| Center headings, left body | Headings centered, body left-aligned | ✓ |
| Everything centered | Full centered layout | |
| Everything left-aligned | Left throughout | |

**User's choice:** Center headings, left body

| Option | Description | Selected |
|--------|-------------|----------|
| Lighter/muted color | Section descriptions in softer tone | ✓ |
| Same as body text | Consistent text color | |
| You decide | Claude picks | |

**User's choice:** Lighter/muted color

| Option | Description | Selected |
|--------|-------------|----------|
| Slightly tight (-0.02em) | Tighter tracking on headings | ✓ |
| Default tracking | Font's default | |
| You decide | Claude picks per size | |

**User's choice:** Slightly tight (-0.02em)

---

## Component Primitives

| Option | Description | Selected |
|--------|-------------|----------|
| Rounded with shadow | Rounded corners, subtle shadow on hover | ✓ |
| Sharp corners, flat | Square corners, no shadow | |
| Pill-shaped | Fully rounded pill buttons | |

**User's choice:** Rounded with shadow

| Option | Description | Selected |
|--------|-------------|----------|
| Primary (filled) | Solid terracotta, white text | ✓ |
| Secondary (outlined) | Terracotta border, transparent bg | ✓ |
| Ghost (text only) | No bg/border, text with hover | ✓ |
| Icon button | Small square/circle for icons | ✓ |

**User's choice:** All four variants selected

| Option | Description | Selected |
|--------|-------------|----------|
| Section wrapper | Reusable section layout component | ✓ |
| Card component | Shared card with padding, radius, shadow | ✓ |
| Badge/tag | Small pill label for tags | ✓ |
| Keep it minimal | Only Container and Button | |

**User's choice:** Section wrapper, Card, Badge/tag

| Option | Description | Selected |
|--------|-------------|----------|
| Subtle shadow only | Soft drop shadow, no border | ✓ |
| Border only | Thin warm border, no shadow | |
| Both border and shadow | Defined edges with elevation | |
| You decide | Claude picks | |

**User's choice:** Subtle shadow only

| Option | Description | Selected |
|--------|-------------|----------|
| Consistent scale | 2-3 radius sizes used consistently | ✓ |
| Match component purpose | Per-component radius | |
| You decide | Claude establishes scale | |

**User's choice:** Consistent scale

| Option | Description | Selected |
|--------|-------------|----------|
| Moderately rounded | 8-12px cards, 12-16px buttons | ✓ |
| Very rounded | 16-24px, playful/bubbly | |
| Slightly rounded | 4-8px, professional | |

**User's choice:** Moderately rounded

| Option | Description | Selected |
|--------|-------------|----------|
| Subtle and smooth | 200-300ms, gentle shifts | ✓ |
| Noticeable and playful | Scale changes, bouncy | |
| Minimal | Only essential feedback | |

**User's choice:** Subtle and smooth

| Option | Description | Selected |
|--------|-------------|----------|
| Consistent theme tokens | Icon sizes sm=16/md=20/lg=24, themed colors | ✓ |
| Context-dependent | Each component decides | |
| You decide | Claude establishes guidelines | |

**User's choice:** Consistent theme tokens

| Option | Description | Selected |
|--------|-------------|----------|
| Terracotta ring | Focus ring uses terracotta shade | ✓ |
| System default | Browser's native focus ring | |
| You decide | Claude picks | |

**User's choice:** Terracotta ring

| Option | Description | Selected |
|--------|-------------|----------|
| No decorations now | Clean solid backgrounds only | ✓ |
| Subtle gradient capability | Soft gradient backgrounds | |
| You decide | Claude decides | |

**User's choice:** No decorations now

| Option | Description | Selected |
|--------|-------------|----------|
| Soft filled pill | Light warm background, darker text | ✓ |
| Outlined pill | Warm border, transparent bg | |
| You decide | Claude designs | |

**User's choice:** Soft filled pill

| Option | Description | Selected |
|--------|-------------|----------|
| src/ directory | src/app/, src/components/, src/lib/ | ✓ |
| Root app/ directory | Flatter structure | |

**User's choice:** src/ directory

| Option | Description | Selected |
|--------|-------------|----------|
| Flat components/ | Simple flat directory | ✓ |
| Grouped by category | ui/, layout/ subfolders | |
| Co-located folders | Each component in own folder | |

**User's choice:** Flat components/

| Option | Description | Selected |
|--------|-------------|----------|
| Accept className | Merge with defaults for overrides | ✓ |
| Fully self-contained | Only own props | |

**User's choice:** Accept className

| Option | Description | Selected |
|--------|-------------|----------|
| Size variants via props | sm/md/lg props | ✓ |
| Single size + className | One default, Tailwind overrides | |
| You decide | Claude picks per component | |

**User's choice:** Size variants via props

| Option | Description | Selected |
|--------|-------------|----------|
| Tailwind defaults | sm:640, md:768, lg:1024, xl:1280, 2xl:1536 | ✓ |
| Custom breakpoints | Project-specific breakpoints | |
| You decide | Claude picks | |

**User's choice:** Tailwind defaults

| Option | Description | Selected |
|--------|-------------|----------|
| Code is the docs | Theme tokens self-documenting | ✓ |
| Brief design tokens doc | Short reference file | |
| You decide | Claude picks | |

**User's choice:** Code is the docs

| Option | Description | Selected |
|--------|-------------|----------|
| No specific reference | Build from discussed decisions | ✓ |
| I have a reference | Will share URL/description | |
| Modern SaaS landing pages | Linear/Notion/Vercel style but warmer | |

**User's choice:** No specific reference

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, icon props | leftIcon/rightIcon React node props | ✓ |
| No, compose manually | Wrap icon+text in flex | |
| You decide | Claude picks | |

**User's choice:** Yes, icon props

| Option | Description | Selected |
|--------|-------------|----------|
| Polymorphic: button or link | Render as <a>/<Link> with href, <button> otherwise | ✓ |
| Always <button> | Separate Link component for navigation | |

**User's choice:** Polymorphic: button or link

---

## Content Constants

| Option | Description | Selected |
|--------|-------------|----------|
| Single file, grouped exports | One constants.ts with named exports | ✓ |
| Multiple files by section | Separate files per section | |
| You decide | Claude organizes | |

**User's choice:** Single file, grouped exports

| Option | Description | Selected |
|--------|-------------|----------|
| Real draft copy | Claude writes realistic student-facing copy | ✓ |
| Structured placeholders | Descriptive placeholder text | |
| I'll provide the copy | User writes text | |

**User's choice:** Real draft copy

| Option | Description | Selected |
|--------|-------------|----------|
| Warm & encouraging | Supportive, positive, self-improvement | ✓ |
| Casual & relatable | Conversational, student slang OK | |
| Clean & professional | Concise, polished, less personality | |

**User's choice:** Warm & encouraging

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, icon names in constants | Icon field like 'clock', 'bar-chart-2' per feature | ✓ |
| Icons in components only | Text only in constants | |
| You decide | Claude decides approach | |

**User's choice:** Yes, icon names in constants

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, all in constants | URLs, email, stats all in constants | ✓ |
| URLs inline in components | Only text in constants | |
| You decide | Claude organizes | |

**User's choice:** Yes, all in constants

| Option | Description | Selected |
|--------|-------------|----------|
| Same file | Types co-located in constants.ts | |
| Separate types.ts | src/lib/types.ts with exported interfaces | ✓ |
| You decide | Claude picks | |

**User's choice:** Separate types.ts

| Option | Description | Selected |
|--------|-------------|----------|
| 3 features | Estimation feedback, planner, time tracking | ✓ |
| 4 features | Add fourth capability | |
| You decide | Claude picks | |

**User's choice:** 3 features

| Option | Description | Selected |
|--------|-------------|----------|
| 4 steps | Estimate -> Track -> Learn -> Improve | ✓ |
| 3 steps | Estimate -> Track -> Improve | |
| You decide | Claude determines | |

**User's choice:** 4 steps

| Option | Description | Selected |
|--------|-------------|----------|
| Include now | All FAQ Q&A pairs in Phase 1 constants | ✓ |
| Add in Phase 3 | Only define Phase 1-2 content | |

**User's choice:** Include now

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, in constants | NAV_ITEMS array with label and anchor href | ✓ |
| Define in nav component | Navigation as component concern | |

**User's choice:** Yes, in constants

| Option | Description | Selected |
|--------|-------------|----------|
| Simplified messaging | "11 releases shipped", "28,000+ lines of code" | ✓ |
| Literal tech stats | Exact version numbers and LOC | |
| Non-numeric messaging | "Built by a student, for students" | |

**User's choice:** Simplified messaging

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, include form config | Platform options, labels, validation messages | ✓ |
| Add in Phase 4 | Form config with form implementation | |

**User's choice:** Yes, include form config

---

## Claude's Discretion

No areas explicitly deferred to Claude's discretion.

## Deferred Ideas

None — discussion stayed within phase scope.
