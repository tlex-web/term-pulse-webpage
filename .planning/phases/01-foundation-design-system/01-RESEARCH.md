# Phase 1: Foundation & Design System - Research

**Researched:** 2026-04-03
**Domain:** Next.js 15 project scaffold, Tailwind CSS v4 theming, React component primitives, content architecture
**Confidence:** HIGH

## Summary

Phase 1 is a greenfield scaffold: create a Next.js 15 App Router project with TypeScript and Tailwind CSS v4, define the terracotta design system via `@theme` in CSS, build five shared component primitives (Container, Button, Section, Card, Badge), and centralize all page copy in `lib/constants.ts`. The project currently has no source code -- only `CLAUDE.md` and `.planning/` exist.

The critical technical insight for this phase is that Tailwind CSS v4 has moved all configuration to CSS via the `@theme` directive -- there is no `tailwind.config.ts`. Additionally, `next/font` integration with Tailwind v4 requires the `@theme inline` syntax to properly resolve CSS variables. These are the two areas most likely to cause issues if following outdated tutorials.

**Primary recommendation:** Use `npx create-next-app@15 --typescript --tailwind --eslint --app --src-dir` to scaffold, then customize `globals.css` with `@theme` tokens matching the UI-SPEC color/spacing/radius/shadow system exactly.

<user_constraints>

## User Constraints (from CONTEXT.md)

### Locked Decisions

**Color Palette & Theming:**
- D-01: Extract the terracotta seed color from the live app at term-pulse.web.app and build the palette from it
- D-02: Palette approach: terracotta primary + warm neutrals (no contrasting accent colors)
- D-03: Light mode only -- no dark mode support
- D-04: CTA buttons use a darker/richer shade of terracotta for visual hierarchy
- D-05: Page background is warm cream/off-white (not pure white)
- D-06: Body text is warm dark brown (not pure black) -- must meet WCAG AA on cream
- D-07: Sections use alternating backgrounds (cream and a slightly different warm shade) for visual rhythm
- D-08: No specific color exclusions -- trust the palette derived from the live app

**Typography & Spacing:**
- D-09: Font: Inter via next/font -- single font for entire page
- D-10: Headings differentiated by weight/size contrast only (no separate display font)
- D-11: Generous, airy whitespace -- large section gaps, roomy padding
- D-12: Container max-width: 1200px
- D-13: Hero headline: extra-large (48-64px desktop), section headings: medium (28-36px)
- D-14: Section headings centered, body/description text left-aligned
- D-15: Section descriptions use a lighter/muted text color for visual hierarchy
- D-16: Letter-spacing: slightly tight (-0.02em) on headings

**Component Primitives:**
- D-17: Project uses src/ directory structure (src/app/, src/components/, src/lib/)
- D-18: Flat components/ directory -- no category subfolders unless a component has multiple files
- D-19: All components accept optional className prop for Tailwind overrides
- D-20 through D-24: Button specification (rounded, shadow on hover, 4 variants, 3 sizes, icon props, polymorphic rendering)
- D-25: Card: subtle shadow only (no border)
- D-26: Badge: soft filled pill with light terracotta background
- D-27: Section wrapper with consistent padding, alternating backgrounds, centered heading
- D-28: No decorative elements on sections
- D-29: Border-radius scale: sm/md/lg tokens (8/12/16px)
- D-30: Hover effects: 200-300ms transitions, gentle color shifts
- D-31: Icon sizing tokens (sm=16, md=20, lg=24)
- D-32: Focus indicators: terracotta-colored ring
- D-33: Responsive breakpoints: Tailwind defaults
- D-34: Size variants via props
- D-35: Design system docs live in code, no separate doc

**Content Constants:**
- D-36 through D-46: All content in lib/constants.ts with grouped named exports, types in lib/types.ts, real draft copy, lucide-react icon identifiers, metadata, nav items, FAQ, form config, 3 features, 4 how-it-works steps, social proof messaging

### Claude's Discretion

No areas explicitly deferred to Claude's discretion -- all discussed areas received specific decisions.

### Deferred Ideas (OUT OF SCOPE)

None -- discussion stayed within phase scope.

</user_constraints>

<phase_requirements>

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| TECH-01 | Page is built with Next.js (App Router) and React | Scaffold via create-next-app@15 with --app --typescript --tailwind --src-dir flags. Verified Next.js 15.5.14 is latest stable 15.x. |
| VIS-01 | Page uses the warm terracotta color palette from TermPulse's Material 3 theme | UI-SPEC provides exact hex values. Implement via Tailwind v4 @theme directive in globals.css. Seed: #C4653A. |
| VIS-02 | Typography and spacing create a warm, personal, student-friendly feel | Inter font via next/font/google with @theme inline integration. Typography scale from UI-SPEC (16/14/36/56px). |
| VIS-03 | Page is fully responsive with mobile-first design, 320px to 1920px+ | Tailwind default breakpoints (sm:640, md:768, lg:1024, xl:1280, 2xl:1536). Container max-width 1200px with responsive padding. |
| VIS-04 | All interactive elements have minimum 48x48px touch targets on mobile | Button sm size uses min-h-[48px] on mobile. Icon buttons are 48x48px. All clickable elements must be verified. |

</phase_requirements>

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 15.5.14 (latest 15.x) | React framework with App Router | Locked decision. Use `npx create-next-app@15` to pin to 15.x (npm latest is 16.x which is too fresh). |
| React | 19.x | UI library | Ships with Next.js 15. |
| TypeScript | 5.x | Type safety | Default with create-next-app. |
| Tailwind CSS | 4.2.2 | Utility-first CSS | Ships with create-next-app. v4 uses CSS-native @theme config. |
| lucide-react | 1.7.0 | SVG icons | Tree-shakeable, consistent design. Used for feature card icon identifiers in constants. |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| next/font | built-in | Font optimization | Load Inter with zero layout shift. Required for D-09. |
| next/image | built-in | Image optimization | Not needed in Phase 1 (no images yet), but import pattern should be known. |

### Not Needed in Phase 1

These are in the project stack but should NOT be installed yet:

| Library | Phase | Reason |
|---------|-------|--------|
| motion | Phase 5 | Animations are Phase 5 scope |
| react-hook-form | Phase 4 | Form is Phase 4 scope |
| zod | Phase 4 | Validation is Phase 4 scope |
| @hookform/resolvers | Phase 4 | Form bridge is Phase 4 scope |

**Installation (Phase 1 only):**
```bash
npx create-next-app@15 . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
npm install lucide-react
```

Note: Running `create-next-app` in the current directory (`.`) since CLAUDE.md already exists. The scaffold will create `src/`, `public/`, `package.json`, etc. around it.

**Version verification (2026-04-03):**
- Next.js 15.5.14 (latest 15.x stable)
- Tailwind CSS 4.2.2
- lucide-react 1.7.0

## Architecture Patterns

### Recommended Project Structure

```
src/
├── app/
│   ├── layout.tsx         # Root layout (Inter font, metadata)
│   ├── page.tsx           # Landing page (imports sections)
│   └── globals.css        # Tailwind imports + @theme tokens
├── components/
│   ├── Container.tsx      # Max-width wrapper
│   ├── Button.tsx         # Polymorphic button (4 variants, 3 sizes)
│   ├── Section.tsx        # Full-width section with alternating bg
│   ├── Card.tsx           # Shadow card (compact/default padding)
│   └── Badge.tsx          # Pill badge
└── lib/
    ├── constants.ts       # All page copy, features, nav, FAQ, form config
    ├── types.ts           # TypeScript interfaces for content structures
    └── utils.ts           # Utility functions (cn helper for className merging)
```

### Pattern 1: Tailwind v4 Theme Tokens in CSS

**What:** All design tokens (colors, radii, shadows, fonts) are defined in `globals.css` via `@theme`, not in a JS config file.

**Critical:** Tailwind v4 has NO `tailwind.config.ts`. All customization is CSS-native.

**Example:**
```css
/* src/app/globals.css */
@import "tailwindcss";

@theme {
  --color-cream: #FDF6F0;
  --color-cream-dark: #F5EAE0;
  --color-terracotta: #C4653A;
  --color-terracotta-dark: #A34E28;
  --color-terracotta-darker: #8B4222;
  --color-terracotta-light: #F5DDD0;
  --color-terracotta-text: #8B4422;
  --color-brown: #3D2517;
  --color-brown-muted: #7A6355;
  --color-border: #E8D5C8;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;

  --shadow-sm: 0 1px 2px rgba(61, 37, 23, 0.06);
  --shadow-md: 0 2px 8px rgba(61, 37, 23, 0.08);
  --shadow-lg: 0 4px 16px rgba(61, 37, 23, 0.10);
}

/* Font integration -- MUST use @theme inline for next/font CSS variables */
@theme inline {
  --font-sans: var(--font-inter);
}
```

Source: [Tailwind CSS Theme Variables docs](https://tailwindcss.com/docs/theme)

### Pattern 2: next/font with Tailwind v4

**What:** Inter is loaded via `next/font/google` with a CSS variable, then wired into Tailwind via `@theme inline`.

**Critical:** Must use `@theme inline` (not plain `@theme`) when referencing CSS variables set by next/font. Without `inline`, the variable may not resolve correctly.

**Example:**
```typescript
// src/app/layout.tsx
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',  // CSS variable name
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-cream text-brown font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
```

Source: [Tailwind CSS v4 discussion #15267](https://github.com/tailwindlabs/tailwindcss/discussions/15267), [Next.js Font Optimization docs](https://nextjs.org/docs/app/getting-started/fonts)

### Pattern 3: Polymorphic Button Component

**What:** Button renders as `<button>`, `<a>`, or Next.js `<Link>` based on the `href` prop.

**Example:**
```typescript
// src/components/Button.tsx
import Link from 'next/link';
import { type ReactNode, type ButtonHTMLAttributes } from 'react';

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  href?: string;
  className?: string;
  children?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

export function Button({ variant = 'primary', size = 'md', href, children, leftIcon, rightIcon, className, ...props }: ButtonProps) {
  // Build class string from variant + size
  const classes = /* variant/size logic */ '';

  if (href) {
    const isExternal = href.startsWith('http');
    if (isExternal) {
      return <a href={href} className={classes} target="_blank" rel="noopener noreferrer">{leftIcon}{children}{rightIcon}</a>;
    }
    return <Link href={href} className={classes}>{leftIcon}{children}{rightIcon}</Link>;
  }

  return <button className={classes} {...props}>{leftIcon}{children}{rightIcon}</button>;
}
```

### Pattern 4: className Merging Utility

**What:** A `cn()` helper that merges Tailwind classes with conflict resolution. Uses `clsx` + `tailwind-merge`.

**Example:**
```typescript
// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Note:** This requires installing `clsx` and `tailwind-merge`:
```bash
npm install clsx tailwind-merge
```

### Pattern 5: Content Constants Structure

**What:** All page copy centralized in a single file with TypeScript types.

**Example:**
```typescript
// src/lib/types.ts
export interface Feature {
  title: string;
  description: string;
  icon: string;  // lucide-react icon name
}

export interface HowItWorksStep {
  number: number;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// src/lib/constants.ts
import type { Feature, HowItWorksStep, NavItem, FAQItem } from './types';

export const HERO_CONTENT = {
  headline: "You're not bad at planning -- you just don't have feedback yet",
  subheadline: "TermPulse tracks how long things actually take...",
  primaryCta: "Sign up for early access",
  secondaryCta: "Try TermPulse on the web",
  secondaryCtaUrl: "https://term-pulse.web.app",
} as const;

export const FEATURES: Feature[] = [/* ... */];
export const HOW_IT_WORKS: HowItWorksStep[] = [/* ... */];
export const NAV_ITEMS: NavItem[] = [/* ... */];
export const FAQ_ITEMS: FAQItem[] = [/* ... */];
// ... etc
```

### Anti-Patterns to Avoid

- **Creating tailwind.config.ts:** Tailwind v4 does NOT use JS config. All tokens go in `@theme` in CSS. If create-next-app generates one, it should be removed.
- **Using `@theme` instead of `@theme inline` for font variables:** next/font sets CSS variables at runtime on the HTML element. Plain `@theme` won't resolve them -- must use `@theme inline`.
- **Hardcoding text in components:** All copy must come from `lib/constants.ts` (D-36). Components import and render constants.
- **Installing Phase 4/5 dependencies now:** Do not install motion, react-hook-form, zod. They add unnecessary bundle weight and create unused imports.
- **Using `--color-*: initial` to clear default colors:** This removes ALL Tailwind color utilities (bg-white, text-black, etc.). Instead, ADD custom colors alongside defaults.
- **Pure white (#FFFFFF) as page background:** Use cream (#FDF6F0) per D-05. Cards can use #FFFFFF for contrast against cream.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Class merging | String concatenation for Tailwind classes | `clsx` + `tailwind-merge` via `cn()` helper | Handles conditional classes and resolves Tailwind conflicts (e.g., `bg-red bg-blue` keeps last) |
| Font loading | Manual @font-face or CDN links | `next/font/google` | Zero layout shift, self-hosted, automatic subsetting |
| CSS custom properties for theming | Manual :root variables | Tailwind v4 `@theme` directive | Generates utility classes automatically (bg-cream, text-brown, etc.) |
| Responsive container | Custom media query CSS | Tailwind responsive utilities + Container component | Consistent breakpoint system, mobile-first by default |
| Icon rendering | Custom SVG imports | `lucide-react` | Consistent sizing, tree-shaking, standardized props |

## Common Pitfalls

### Pitfall 1: create-next-app Version Mismatch

**What goes wrong:** Running `npx create-next-app@latest` installs Next.js 16.x (current npm latest), not 15.x as specified in CLAUDE.md.
**Why it happens:** Next.js 16 was released late 2025 and is now the default.
**How to avoid:** Pin the version: `npx create-next-app@15` to get the latest 15.x scaffold.
**Warning signs:** `package.json` shows `"next": "^16"` or the generated code uses Next.js 16-specific APIs.

### Pitfall 2: Tailwind v4 @theme Font Variable Resolution

**What goes wrong:** `font-sans` utility doesn't apply the Inter font -- falls back to system fonts.
**Why it happens:** Using `@theme { --font-sans: var(--font-inter); }` without the `inline` keyword. The CSS variable from next/font isn't resolved at theme compilation time.
**How to avoid:** Use `@theme inline { --font-sans: var(--font-inter); }` specifically for font variables that reference next/font CSS variables.
**Warning signs:** Inspecting the rendered page shows `font-family: var(--font-sans)` but the computed value is the browser default, not Inter.

### Pitfall 3: Clearing Default Tailwind Colors

**What goes wrong:** Using `--color-*: initial` in @theme removes ALL default Tailwind colors including white, black, gray, etc.
**Why it happens:** The `*: initial` syntax clears the entire namespace.
**How to avoid:** Add custom colors alongside defaults. Do NOT use `--color-*: initial`. The custom color names (cream, terracotta, brown) won't conflict with Tailwind defaults.
**Warning signs:** `bg-white`, `text-black`, `border-gray-200` stop working.

### Pitfall 4: WCAG Contrast on Warm Palette

**What goes wrong:** Text secondary (#7A6355) on cream (#FDF6F0) is close to the 4.5:1 AA minimum (estimated ~4.8:1). Could fail with slight rendering differences.
**Why it happens:** Warm palettes inherently have lower contrast between mid-tones and light backgrounds.
**How to avoid:** Test all color combinations with a contrast checker immediately after setting up the theme. The UI-SPEC lists specific pairs to verify. If #7A6355 fails, darken slightly to #6E5A4C or similar.
**Warning signs:** Automated accessibility tools flag contrast issues on muted text.

### Pitfall 5: Touch Target Compliance on Small Buttons

**What goes wrong:** Button `size="sm"` (h-36px) fails the 48px minimum touch target requirement (VIS-04).
**Why it happens:** Visual size and touch target size are conflated -- the button looks right but is too small to tap reliably.
**How to avoid:** Use `min-h-[48px]` on mobile breakpoints for all interactive elements, even if the visual height is smaller. The touch target can extend beyond the visual boundary via padding.
**Warning signs:** Lighthouse or manual testing flags touch targets below 48x48px on mobile viewport.

### Pitfall 6: create-next-app in Non-Empty Directory

**What goes wrong:** `create-next-app` may fail or behave unexpectedly when run in a directory that already has files (CLAUDE.md, .planning/, .git/).
**Why it happens:** The scaffold expects an empty or fresh directory.
**How to avoid:** Run with `.` as the directory name and say "yes" when prompted about the non-empty directory. Alternatively, scaffold in a temp directory and copy files over. Test which approach works.
**Warning signs:** Error messages about existing files, or CLAUDE.md/.planning/ getting overwritten.

## Code Examples

### Complete globals.css Setup

```css
/* src/app/globals.css */
@import "tailwindcss";

/* Custom theme tokens from UI-SPEC */
@theme {
  /* Colors */
  --color-cream: #FDF6F0;
  --color-cream-dark: #F5EAE0;
  --color-terracotta: #C4653A;
  --color-terracotta-dark: #A34E28;
  --color-terracotta-darker: #8B4222;
  --color-terracotta-light: #F5DDD0;
  --color-terracotta-text: #8B4422;
  --color-brown: #3D2517;
  --color-brown-muted: #7A6355;
  --color-border: #E8D5C8;

  /* Border radius */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;

  /* Shadows (warm brown tint) */
  --shadow-sm: 0 1px 2px rgba(61, 37, 23, 0.06);
  --shadow-md: 0 2px 8px rgba(61, 37, 23, 0.08);
  --shadow-lg: 0 4px 16px rgba(61, 37, 23, 0.10);
}

/* Font -- must use @theme inline for next/font CSS variable resolution */
@theme inline {
  --font-sans: var(--font-inter);
}

/* Base styles */
body {
  background-color: var(--color-cream);
  color: var(--color-brown);
}
```

### Complete layout.tsx Setup

```typescript
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'TermPulse - Learn to Estimate Time Accurately',
  description: 'A weekly planner that teaches university students to estimate time accurately. Track, learn, and improve your planning skills.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

### Container Component

```typescript
// src/components/Container.tsx
import { cn } from '@/lib/utils';

interface ContainerProps {
  className?: string;
  children: React.ReactNode;
}

export function Container({ className, children }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  );
}
```

### Section Component

```typescript
// src/components/Section.tsx
import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps {
  background?: 'primary' | 'secondary';
  className?: string;
  children: React.ReactNode;
}

export function Section({ background = 'primary', className, children }: SectionProps) {
  return (
    <section
      className={cn(
        'py-12 md:py-16',
        background === 'primary' ? 'bg-cream' : 'bg-cream-dark',
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| tailwind.config.js/ts | @theme in CSS | Tailwind v4 (Jan 2025) | No JS config file. All tokens in globals.css. |
| @tailwind base/components/utilities | @import "tailwindcss" | Tailwind v4 (Jan 2025) | Single import replaces three directives. |
| framer-motion package | motion package (import from motion/react) | 2024 rebrand | Package name changed but API is same. Not needed Phase 1. |
| next/font with tailwind.config.ts fontFamily | next/font with @theme inline --font-sans | Tailwind v4 (Jan 2025) | Must use @theme inline for CSS variable fonts. |
| create-next-app@latest for Next.js 15 | create-next-app@15 | Next.js 16 release (late 2025) | Must pin version to avoid getting v16. |

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None detected (greenfield) |
| Config file | none -- see Wave 0 |
| Quick run command | `npm run build` (type-check + build verification) |
| Full suite command | `npm run build && npm run lint` |

### Phase Requirements to Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| TECH-01 | Next.js app runs with App Router and TypeScript | smoke | `npm run dev` (manual verify) + `npm run build` | N/A -- Wave 0 |
| VIS-01 | Terracotta color palette renders | manual | Visual inspection of rendered page | N/A |
| VIS-02 | Inter font loads, typography scale applies | manual | Visual inspection + DevTools computed style check | N/A |
| VIS-03 | Responsive from 320px to 1920px | manual | Browser DevTools responsive mode | N/A |
| VIS-04 | 48px touch targets on mobile | manual | DevTools element inspector measuring hit areas | N/A |

### Sampling Rate

- **Per task commit:** `npm run build` (catches TypeScript errors and build failures)
- **Per wave merge:** `npm run build && npm run lint`
- **Phase gate:** Build succeeds, lint passes, visual spot-check at 320px/768px/1920px

### Wave 0 Gaps

- [ ] No test framework needed for Phase 1 -- all requirements are visual/structural and verified via build success + manual inspection
- [ ] `npm run build` serves as the automated validation gate (TypeScript compilation + Next.js build)
- [ ] Lint config ships with create-next-app (ESLint with next/core-web-vitals)

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js runtime | Yes | 24.8.0 | -- |
| npm | Package management | Yes | 11.10.0 | -- |
| npx | create-next-app scaffold | Yes | 11.10.0 | -- |
| git | Version control | Yes | 2.48.1 | -- |

**Missing dependencies with no fallback:** None.

**Missing dependencies with fallback:** None.

All required tools are available. Node.js 24.8.0 exceeds Next.js 15's minimum requirement (Node.js 18.18.0+).

## Open Questions

1. **create-next-app behavior in non-empty directory**
   - What we know: The directory contains CLAUDE.md and .planning/. create-next-app usually expects empty directories.
   - What's unclear: Whether `create-next-app@15 .` will work cleanly or need a workaround (scaffold in temp dir, then move files).
   - Recommendation: Try `create-next-app@15 .` first. If it fails, scaffold in a temp directory and copy the generated files over, preserving existing CLAUDE.md and .planning/.

2. **WCAG AA contrast for text secondary**
   - What we know: #7A6355 on #FDF6F0 is estimated at ~4.8:1, just above the 4.5:1 AA minimum.
   - What's unclear: Whether rendering differences across browsers/OS could push it below threshold.
   - Recommendation: Verify with a contrast checker tool during implementation. Have a fallback color (#6E5A4C) ready if it fails.

3. **Inter font weight loading in next/font**
   - What we know: Inter is a variable font. We need weights 400 and 700.
   - What's unclear: Whether specifying `weight: ['400', '700']` or omitting weight (to get the variable font with all weights) is better for bundle size.
   - Recommendation: Omit the `weight` parameter for variable fonts -- next/font will load the variable font file which includes all weights in a single file with minimal size overhead.

## Sources

### Primary (HIGH confidence)
- [Tailwind CSS Theme Variables docs](https://tailwindcss.com/docs/theme) -- @theme directive syntax, namespaces, inline option
- [Next.js Installation docs](https://nextjs.org/docs/app/getting-started/installation) -- create-next-app flags and setup
- [Next.js Font Optimization docs](https://nextjs.org/docs/app/getting-started/fonts) -- next/font/google setup
- npm registry -- version verification for all packages (2026-04-03)

### Secondary (MEDIUM confidence)
- [Tailwind CSS v4 + next/font discussion #15267](https://github.com/tailwindlabs/tailwindcss/discussions/15267) -- @theme inline requirement for font CSS variables
- [Next.js + Tailwind v4 font guide (buildwithmatija.com)](https://www.buildwithmatija.com/blog/how-to-use-custom-google-fonts-in-next-js-15-and-tailwind-v4) -- Integration pattern confirmation
- [Tailwind CSS v4 + Next.js font issue #76074](https://github.com/vercel/next.js/issues/76074) -- Known issue with font variable resolution

### Tertiary (LOW confidence)
- None -- all findings verified with official sources.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all versions verified via npm registry, setup patterns confirmed via official docs
- Architecture: HIGH -- project structure follows Next.js conventions, component patterns are standard React/TypeScript
- Pitfalls: HIGH -- font variable issue confirmed via multiple GitHub discussions and official docs; version pinning verified via npm registry

**Research date:** 2026-04-03
**Valid until:** 2026-05-03 (stable technologies, 30-day window)
