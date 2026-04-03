# Phase 2: Static Content Sections - Research

**Researched:** 2026-04-03
**Domain:** React component composition, responsive layouts, icon mapping, CSS connectors, phone mockup styling
**Confidence:** HIGH

## Summary

Phase 2 transforms the prototype page.tsx into production-ready content sections: hero with phone mockup, social proof bar, feature cards with lucide icons, how-it-works steps with connectors, and a footer with CTA. The codebase is well-prepared -- all content lives in `lib/constants.ts`, reusable primitives (Section, Card, Button, Badge, Container) exist from Phase 1, and the design token system is established in globals.css.

The main technical challenges are: (1) mapping icon name strings from constants to actual lucide-react components, (2) building a convincing phone frame mockup in pure CSS, (3) implementing horizontal step connectors that gracefully switch to vertical on mobile, and (4) structuring the new section components to cleanly replace the prototype sections in page.tsx.

**Primary recommendation:** Build 5 new section components (HeroSection, SocialProofBar, FeaturesSection, HowItWorksSection, FooterSection) that consume existing constants and primitives. Use an explicit icon lookup map rather than dynamic imports. Implement phone frame and connectors with pure CSS/Tailwind -- no SVG libraries needed.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Split layout -- text (headline, subheadline, CTAs) on left, app screenshot in phone mockup on right
- **D-02:** Phone frame mockup style -- screenshot displayed inside a minimal phone bezel/frame to communicate "mobile app"
- **D-03:** Mobile responsive: stacks to text first, mockup below on small screens (keeps CTAs above the fold)
- **D-04:** Placeholder before real screenshots: wireframe illustration inside the phone frame suggesting an app screen
- **D-05:** Primary CTA is filled Button (existing primary variant), secondary CTA ("Try TermPulse on the web") uses outlined Button (existing secondary variant)
- **D-06:** Lucide icons rendered inside terracotta-tinted circle backgrounds (icon name strings mapped to actual lucide-react components)
- **D-07:** 3-column grid on desktop (existing layout), stacking to 1-column on mobile. Uses existing Card component
- **D-08:** Keep existing Card shadow/hover behavior from Phase 1
- **D-09:** Horizontal steps with connectors on desktop -- 4 steps in a row with dotted lines and small chevron arrows between them
- **D-10:** Connector style: dotted/dashed line with arrow, terracotta-muted color, lightweight
- **D-11:** Each step keeps the numbered circle (existing), title, and description
- **D-12:** Mobile: stacks vertically with a vertical dotted line connector between steps
- **D-13:** Stats bar positioned between hero and features section (current placement), on secondary background
- **D-14:** Horizontal row of stats with visual separators, centered layout
- **D-15:** Simple single-row layout -- left: logo/tagline ("Built by a student, for students"), right: links (web app, privacy note) and copyright
- **D-16:** Footer includes a small secondary-style CTA button linking to #signup to catch visitors who scroll all the way down
- **D-17:** Footer uses the existing FOOTER constants from lib/constants.ts

### Claude's Discretion
- Icon-to-component mapping approach (dynamic lookup vs explicit imports)
- Exact phone frame bezel styling and proportions
- Connector arrow/line implementation details (CSS borders, SVG, or pseudo-elements)
- Wireframe illustration approach for hero placeholder

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| HERO-01 | Visitor sees compelling headline and subheadline within 5 seconds | Content exists in HERO_CONTENT constant. Split layout with text on left ensures immediate visibility. |
| HERO-02 | Visitor sees primary CTA button prominently in hero section | Button component exists with primary variant. D-05 locks the approach. |
| HERO-03 | Visitor sees a real app screenshot or device mockup in hero section | Phone frame mockup component needed (D-02). Placeholder wireframe until real screenshots (D-04). |
| FEAT-01 | 3-4 feature highlight cards covering estimation feedback, weekly planner, time tracking | FEATURES constant has 3 items. Card component exists. D-07 locks 3-column grid. |
| FEAT-02 | Each feature card has icon/visual and concise student-friendly description | Icon mapping needed (D-06). Lucide icons verified as available in installed package. |
| HOW-01 | Step-by-step "How it works" section explaining estimate-track-learn-improve loop | HOW_IT_WORKS constant has 4 steps. D-09 locks horizontal layout with connectors. |
| HOW-02 | Each step has visual element making the flow scannable | Numbered circles exist in prototype. Connectors (D-09, D-10) add visual flow. |
| FOOT-01 | Footer displays contact info, privacy note, link to term-pulse.web.app | FOOTER constant has all content. D-15 locks layout. |
| PROOF-01 | Social proof elements -- app maturity stats and credibility messaging | SOCIAL_PROOF constant has 3 items. D-13/D-14 lock placement and layout. |
| CTA-01 | Secondary "Try it now" CTA linking to term-pulse.web.app | D-05 covers hero secondary CTA. D-16 adds footer CTA. |
</phase_requirements>

## Project Constraints (from CLAUDE.md)

- Next.js 15.x with App Router, React 19.x, TypeScript 5.x
- Tailwind CSS v4 (CSS-native config via `@theme`, no tailwind.config file)
- lucide-react for icons (tree-shakeable, explicit imports)
- Content from constants -- no hardcoded text in components
- `cn()` utility from `lib/utils.ts` for className merging (clsx + tailwind-merge)
- Existing design tokens: `text-brown`, `text-brown-muted`, `text-terracotta`, `bg-cream`, `bg-cream-dark`, `bg-terracotta-dark`, etc.
- No styled-components, no Redux/Zustand, no Pages Router
- Static/SSG where possible
- GSD workflow enforcement for file changes

## Standard Stack

### Core (Already Installed)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 15.5.14 | Framework | Already installed, App Router |
| React | 19.1.0 | UI library | Already installed |
| TypeScript | 5.x | Type safety | Already configured |
| Tailwind CSS | 4.x | Styling | Already configured with @theme tokens |
| lucide-react | 1.7.0 | SVG icons | Already installed, all needed icons verified present |
| clsx + tailwind-merge | 2.1.1 / 3.5.0 | Class merging | Already installed, exposed via `cn()` |

### No New Dependencies Needed

Phase 2 requires zero new npm packages. All needed libraries are already installed. The phone mockup, connectors, and layout work are pure CSS/Tailwind.

## Architecture Patterns

### Recommended Component Structure
```
src/
├── components/
│   ├── Button.tsx          # (exists) Polymorphic button
│   ├── Card.tsx            # (exists) Card with padding variants
│   ├── Section.tsx         # (exists) Section wrapper
│   ├── Container.tsx       # (exists) Max-width container
│   ├── Badge.tsx           # (exists) Pill badge
│   ├── HeroSection.tsx     # NEW - hero with phone mockup
│   ├── SocialProofBar.tsx  # NEW - stats bar with separators
│   ├── FeaturesSection.tsx # NEW - feature cards with icons
│   ├── HowItWorksSection.tsx # NEW - steps with connectors
│   └── FooterSection.tsx   # NEW - footer with CTA
├── lib/
│   ├── constants.ts        # (exists) All content
│   ├── types.ts            # (exists) TypeScript types
│   ├── utils.ts            # (exists) cn() utility
│   └── icons.ts            # NEW - icon name-to-component map
└── app/
    └── page.tsx            # MODIFIED - replace prototype with production sections
```

### Pattern 1: Icon Name Mapping
**What:** Map string icon names from constants to lucide-react components using an explicit lookup object.
**When to use:** When icon names are stored as strings in data (constants.ts) and need to render as React components.
**Recommendation:** Use explicit imports + Record map. This is tree-shakeable and type-safe.

```typescript
// src/lib/icons.ts
import {
  BarChart3,
  Calendar,
  Timer,
  Lightbulb,
  TrendingUp,
  Target,
  type LucideIcon,
} from 'lucide-react';

export const iconMap: Record<string, LucideIcon> = {
  BarChart3,
  Calendar,
  Timer,
  Lightbulb,
  TrendingUp,
  Target,
};
```

**Why not dynamic imports:** `lucide-react` supports `dynamicIconImports` but it adds async complexity and code-splitting overhead for only 6 icons. Explicit imports are simpler, synchronous, and fully tree-shakeable. The bundle impact of 6 icons is negligible (~2-3KB).

### Pattern 2: Phone Frame Mockup (Pure CSS)
**What:** A CSS-only phone bezel frame around a screenshot/placeholder image.
**When to use:** Hero section device mockup (D-02).

```typescript
// PhoneMockup component concept
function PhoneMockup({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-[280px] md:w-[320px]">
      {/* Phone frame */}
      <div className="rounded-[40px] border-[8px] border-brown/80 bg-white p-2 shadow-xl">
        {/* Notch */}
        <div className="absolute left-1/2 top-0 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-brown/80" />
        {/* Screen area */}
        <div className="overflow-hidden rounded-[28px] bg-cream-dark aspect-[9/19.5]">
          {children}
        </div>
      </div>
    </div>
  );
}
```

**Key proportions:** Modern phone aspect ratio is roughly 9:19.5. Border radius ~40px for outer frame, ~28px for screen. Border width 6-10px for bezel thickness. These are discretionary (D-02 allows Claude to decide exact styling).

### Pattern 3: Wireframe Placeholder
**What:** A simple SVG or Tailwind-based wireframe suggesting an app screen, used until real screenshots arrive.
**When to use:** Inside the phone mockup when no real screenshot is available (D-04).

```typescript
// Simple wireframe placeholder - lines and blocks suggesting a planner UI
function WireframePlaceholder() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      {/* Fake status bar */}
      <div className="flex justify-between">
        <div className="h-2 w-12 rounded bg-brown/10" />
        <div className="h-2 w-8 rounded bg-brown/10" />
      </div>
      {/* Fake header */}
      <div className="h-4 w-3/4 rounded bg-terracotta/20" />
      {/* Fake task rows */}
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-sm bg-terracotta/15" />
          <div className="h-3 flex-1 rounded bg-brown/8" />
        </div>
      ))}
      {/* Fake bottom nav */}
      <div className="mt-auto flex justify-around">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-3 w-6 rounded bg-brown/10" />
        ))}
      </div>
    </div>
  );
}
```

### Pattern 4: Step Connectors (CSS Pseudo-elements)
**What:** Dotted lines with chevron arrows between how-it-works steps.
**When to use:** D-09 (horizontal on desktop) and D-12 (vertical on mobile).

**Implementation approach:** Use CSS pseudo-elements (`::after`) on each step container (except the last) to draw the connector. This avoids extra DOM elements and SVG complexity.

```typescript
// Each step wrapper (not the last one) gets a connector
// Desktop: horizontal dashed line with arrow
// Mobile: vertical dashed line

// Step wrapper classes (Tailwind):
// "relative" on each step
// "after:content-[''] after:absolute after:hidden lg:after:block"
// "after:top-5 after:left-full after:w-8 after:border-t-2 after:border-dashed after:border-terracotta/30"

// For the chevron arrow, use a small CSS triangle or a tiny lucide ChevronRight icon
// between steps. The icon approach is simpler and more consistent.
```

**Recommended:** Use a `ChevronRight` lucide icon positioned absolutely between steps rather than pure CSS arrows. This is visually cleaner and aligns with the icon design language. Add `ChevronRight` to the icon map.

### Pattern 5: Stats Separators
**What:** Visual dividers between social proof items.
**When to use:** D-14 stats bar.

```typescript
// Use border-left on each item except first, or a pipe character
// CSS approach:
// "divide-x divide-border" on the flex container (Tailwind divide utility)
// Each item gets horizontal padding
```

### Anti-Patterns to Avoid
- **Hardcoded text in components:** All copy MUST come from constants.ts. This is a locked project convention.
- **Dynamic icon imports for small sets:** Overkill async complexity for 6 icons. Use explicit map.
- **SVG files for connectors:** Overengineered. CSS borders and pseudo-elements handle dotted lines.
- **Complex phone mockup libraries:** No need for device-mockup npm packages. Pure CSS is sufficient and avoids dependencies.
- **Separate components per feature card:** Don't make FeatureCard1, FeatureCard2, etc. Map over the FEATURES array with a single card pattern.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Icon rendering from strings | Custom dynamic import system | Explicit `Record<string, LucideIcon>` map | 6 icons total -- map is simpler, synchronous, tree-shakeable |
| Phone device frame | Install a device mockup library | Pure CSS border-radius + border | Only one mockup needed, CSS handles it perfectly |
| Class merging | String concatenation | `cn()` utility (already exists) | Handles Tailwind class conflicts properly via tailwind-merge |
| Responsive grid | Custom media query CSS | Tailwind responsive prefixes (`sm:`, `lg:`) | Built into Tailwind, well-tested |
| Section layout | Custom section wrappers | Existing `Section` + `Container` components | Already built in Phase 1, handles padding and max-width |

## Common Pitfalls

### Pitfall 1: Forgetting to Remove Prototype Sections
**What goes wrong:** The current page.tsx has "Button Showcase" and "FAQ Showcase" sections that are prototype/demo content. If left in place alongside new production sections, the page has duplicate or irrelevant content.
**Why it happens:** New sections get added but old demo sections aren't cleaned up.
**How to avoid:** When building the final page.tsx, explicitly replace ALL existing section content. Remove the Button Showcase and FAQ Showcase entirely.
**Warning signs:** Page has sections titled with component names rather than user-facing copy.

### Pitfall 2: Icon Import Mismatch
**What goes wrong:** The icon name in constants.ts (e.g., `"BarChart3"`) doesn't exactly match the lucide-react export name, causing undefined renders.
**Why it happens:** lucide-react uses PascalCase exports (`BarChart3`) but kebab-case filenames (`bar-chart-3.js`). Easy to confuse.
**How to avoid:** The icon map must use exact PascalCase names matching lucide-react exports. All 6 needed icons verified present: `BarChart3`, `Calendar`, `Timer`, `Lightbulb`, `TrendingUp`, `Target`.
**Warning signs:** Icons render as nothing or throw "undefined is not a function" errors.

### Pitfall 3: Phone Mockup Aspect Ratio on Small Screens
**What goes wrong:** The phone mockup takes too much vertical space on mobile, pushing CTAs far below the fold.
**Why it happens:** Fixed aspect ratio (9:19.5) on a wide mockup creates very tall elements on mobile.
**How to avoid:** D-03 specifies text first, mockup below on mobile. Use responsive width (`w-[220px] md:w-[280px] lg:w-[320px]`) and consider capping max-height on mobile.
**Warning signs:** On mobile, the CTA buttons are not visible without scrolling.

### Pitfall 4: Connector Lines Breaking at Responsive Breakpoints
**What goes wrong:** Horizontal connectors between steps don't cleanly switch to vertical on mobile. Half-visible lines appear at tablet widths.
**Why it happens:** The transition from 4-column horizontal to 1-column vertical has an awkward middle state at tablet breakpoint.
**How to avoid:** Use `lg:` breakpoint for horizontal connectors (matching the `lg:grid-cols-4` layout). Below `lg`, always show vertical connectors. Don't try a 2x2 grid intermediate state.
**Warning signs:** Connectors point in wrong directions or float disconnected at `md` breakpoint.

### Pitfall 5: Footer Layout Wrapping Poorly
**What goes wrong:** The two-column footer (left: tagline, right: links) wraps awkwardly on small screens.
**Why it happens:** Flexbox without proper wrapping or stacking breaks at narrow widths.
**How to avoid:** Use `flex-col md:flex-row` with text-center on mobile. Keep it simple -- single column stacked on mobile.
**Warning signs:** Links overlap tagline or copyright text at 320px width.

### Pitfall 6: `"use client"` Directive Placement
**What goes wrong:** Components that use client-side features (event handlers, hooks) fail in Server Components.
**Why it happens:** Next.js 15 App Router defaults to Server Components. Any component using onClick, useState, etc. needs `"use client"`.
**How to avoid:** For Phase 2, most sections are static and DON'T need `"use client"`. The existing Button already handles its own interactivity. Only add `"use client"` if a section component itself uses hooks or event handlers. page.tsx can remain a Server Component if it only composes other components.
**Warning signs:** "useState can only be used in Client Components" build errors.

## Code Examples

### Verified: Lucide Icon Import Pattern
```typescript
// Source: lucide-react package (installed v1.7.0)
import { BarChart3, Calendar, Timer, Lightbulb, TrendingUp, Target } from 'lucide-react';

// Usage with terracotta circle background (D-06):
<div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-light">
  <BarChart3 className="h-6 w-6 text-terracotta" />
</div>
```

### Verified: Section Component Usage
```typescript
// Source: src/components/Section.tsx (Phase 1)
// Alternating backgrounds:
<Section background="primary">  {/* bg-cream */}
<Section background="secondary"> {/* bg-cream-dark */}

// With anchor ID for navigation:
<Section id="features" background="primary">
```

### Verified: Button with href (existing pattern)
```typescript
// Source: src/components/Button.tsx (Phase 1)
// Internal anchor link:
<Button variant="primary" size="lg" href="#signup">Sign up for early access</Button>

// External link (auto-detects, adds target="_blank"):
<Button variant="secondary" size="lg" href="https://term-pulse.web.app">Try TermPulse</Button>
```

### Verified: Tailwind Divide Utility for Separators
```typescript
// Tailwind CSS v4 - divide utility for visual separators between stats
<div className="flex flex-wrap justify-center divide-x divide-border">
  {SOCIAL_PROOF.map((item) => (
    <div key={item.label} className="px-6 md:px-10 text-center">
      <p className="text-2xl font-bold text-terracotta">{item.value}</p>
      <p className="text-sm text-brown-muted">{item.label}</p>
    </div>
  ))}
</div>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| framer-motion package | motion package (import from `motion/react`) | 2024 | Phase 2 does NOT use animation (Phase 5). No impact yet. |
| tailwind.config.ts | CSS @theme directive | Tailwind v4 (Jan 2025) | Already configured in globals.css. New tokens go in @theme block. |
| lucide-react dynamic imports | Explicit named imports | Always preferred for small sets | Use Record map for the 6 needed icons. |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None installed |
| Config file | none -- see Wave 0 |
| Quick run command | N/A |
| Full suite command | N/A |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| HERO-01 | Headline visible in hero | manual-only | Visual inspection (static content) | N/A |
| HERO-02 | Primary CTA button in hero | manual-only | Visual inspection | N/A |
| HERO-03 | Phone mockup in hero | manual-only | Visual inspection | N/A |
| FEAT-01 | 3 feature cards render | smoke | `npm run build` (build succeeds = components render) | N/A |
| FEAT-02 | Icons render in feature cards | smoke | `npm run build` | N/A |
| HOW-01 | 4 how-it-works steps render | smoke | `npm run build` | N/A |
| HOW-02 | Visual connectors between steps | manual-only | Visual inspection | N/A |
| FOOT-01 | Footer with links and privacy | smoke | `npm run build` | N/A |
| PROOF-01 | Social proof stats bar | smoke | `npm run build` | N/A |
| CTA-01 | Secondary CTA links to web app | smoke | `npm run build` | N/A |

**Justification for manual-only:** Phase 2 is entirely visual/layout work. The primary validation is `npm run build` (TypeScript compilation + Next.js build succeeds) and visual inspection. No unit test framework is needed for static content rendering. A test framework could be introduced later (Phase 4 for form logic) but would add zero value for layout-only components.

### Sampling Rate
- **Per task commit:** `npm run build`
- **Per wave merge:** `npm run build && npm run lint`
- **Phase gate:** Build success + visual inspection of all sections

### Wave 0 Gaps
- No test framework installed -- not needed for Phase 2 (layout-only components)
- Validation is build-success + visual review

## Open Questions

1. **Phone mockup notch vs clean top**
   - What we know: Modern phones have dynamic island / notch cutouts
   - What's unclear: Whether adding a notch detail improves the mockup or adds visual noise
   - Recommendation: Start with a subtle notch (small rounded rectangle at top center). Can be removed if it looks cluttered. This is Claude's discretion per CONTEXT.md.

2. **Third social proof item formatting**
   - What we know: SOCIAL_PROOF[2] has value "1" and label "Built by a student, for students" -- it's qualitative, not quantitative
   - What's unclear: Whether it should display the same way as the numeric stats
   - Recommendation: Render all three consistently. The "1" with the tagline label works as-is. Alternatively, skip the "1" value for this item and show only the label as a tagline. This is a minor presentation choice.

## Sources

### Primary (HIGH confidence)
- Project codebase -- all existing components, constants, types, and styling verified by reading source files
- lucide-react 1.7.0 (installed) -- all 6 needed icons verified present: BarChart3, Calendar, Timer, Lightbulb, TrendingUp, Target
- Tailwind CSS v4 -- @theme configuration verified in globals.css

### Secondary (MEDIUM confidence)
- Phone mockup CSS patterns -- common community approach, no single authoritative source. Proportions based on standard mobile device dimensions (9:19.5 aspect ratio).

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all libraries already installed and verified
- Architecture: HIGH -- component structure follows established Phase 1 patterns
- Pitfalls: HIGH -- based on direct code inspection and known React/Next.js behaviors
- Phone mockup: MEDIUM -- CSS approach is standard but exact proportions are discretionary
- Connectors: MEDIUM -- CSS pseudo-elements work but details depend on visual tuning

**Research date:** 2026-04-03
**Valid until:** 2026-05-03 (stable -- no fast-moving dependencies)
