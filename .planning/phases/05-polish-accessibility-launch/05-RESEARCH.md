# Phase 5: Polish, Accessibility & Launch - Research

**Researched:** 2026-04-04
**Domain:** Scroll animations (Motion), WCAG AA accessibility, Next.js SSG/SEO/OG, Vercel deployment
**Confidence:** HIGH

## Summary

Phase 5 brings together four distinct workstreams: scroll-reveal animations, accessibility compliance, SEO/metadata, and deployment. The existing codebase is well-structured with a clear Section wrapper component and centralized constants -- both ideal integration points. The Motion library (v12.38.0) is already installed and partially used in the SignupSection, so extending it to scroll animations is straightforward.

A critical finding from the contrast audit: the primary `terracotta` color (#C4653A) **fails WCAG AA** for normal-sized text on both cream and white backgrounds (3.72:1 and 3.99:1 respectively -- needs 4.5:1). More urgently, the current focus ring (`ring-terracotta/50`) produces only 1.84:1 contrast, far below the 3:1 minimum for non-text UI components. The existing `terracotta-text` (#8B4422) and `terracotta-dark` (#A34E28) colors both pass AA and should replace `terracotta` wherever it appears as text color.

**Primary recommendation:** Fix contrast issues first (they affect most components), then add scroll animations via a reusable `AnimateOnScroll` wrapper using Motion's `whileInView`, then add metadata/OG image/JSON-LD, and finally configure Vercel deployment.

<user_constraints>

## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Sections reveal on scroll with fade-up effect (opacity 0->1 + translateY ~20-30px upward)
- **D-02:** Child elements within sections stagger their entrance (50-100ms delay between items) -- applies to feature cards, how-it-works steps, FAQ items
- **D-03:** Gentle timing: 500-700ms duration with ease-out curve. Sections trigger when ~20% visible in viewport
- **D-04:** Use Motion library (motion/react) for scroll-triggered animations -- already in project stack
- **D-05:** When prefers-reduced-motion is set, disable ALL animations entirely -- content appears instantly with no transitions
- **D-06:** Implemented via Motion's built-in reduced motion support or a media query wrapper
- **D-07:** Page title follows problem-focused framing: "TermPulse -- Learn to Estimate Time Accurately"
- **D-08:** Meta description highlights the estimation feedback loop for students
- **D-09:** Open Graph image auto-generated using Next.js OG image generation (next/og) -- branded card with TermPulse name, tagline, and terracotta gradient
- **D-10:** Add JSON-LD structured data with SoftwareApplication schema type
- **D-11:** Use Next.js App Router Metadata API for all meta tags (no third-party SEO library)
- **D-12:** All text must meet WCAG AA contrast ratio (4.5:1 minimum) -- verify terracotta-on-cream and focus ring contrast (flagged in Phase 1 D-32)
- **D-13:** All app screenshots get descriptive alt text explaining what the screen shows
- **D-14:** Full keyboard navigation verification with visible terracotta focus indicators on all interactive elements
- **D-15:** Testing approach: automated axe-core/Lighthouse accessibility audit + manual keyboard navigation walkthrough
- **D-16:** Page uses Next.js static generation (SSG) -- no server-side rendering needed for a landing page
- **D-17:** Target Lighthouse performance score 90+ on mobile
- **D-18:** Optimize images via next/image (already in use) -- ensure proper sizing, lazy loading on non-hero images, priority on hero
- **D-19:** Deploy to Vercel with automatic deploys from GitHub repository
- **D-20:** Web3Forms API key stored as NEXT_PUBLIC_WEB3FORMS_KEY environment variable in Vercel (not hardcoded)
- **D-21:** Custom domain -- user will purchase domain; Claude suggests domain name options; Vercel custom domain DNS configuration documented
- **D-22:** No extra launch ceremony beyond requirements -- SSG, Lighthouse 90+, WCAG AA, meta tags covers it

### Claude's Discretion
- Exact scroll trigger threshold and rootMargin values
- Motion animation easing curve specifics
- OG image layout and typography details
- JSON-LD schema field values beyond type
- Lighthouse optimization techniques (code splitting, font preloading, etc.)
- Specific domain name suggestions for the user to consider

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope

</user_constraints>

<phase_requirements>

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| ANIM-01 | Content sections animate in on scroll with subtle reveal effects (fade-in, slide-up) | Motion `whileInView` prop with fade-up pattern; AnimateOnScroll wrapper component; Section.tsx integration point |
| ANIM-02 | Animations are performant and do not cause jank on mobile devices or budget hardware | `transform` + `opacity` only (GPU-composited); `once: true` to stop observing; reduced motion respects `prefers-reduced-motion` |
| A11Y-01 | All text meets WCAG AA color contrast ratio (4.5:1 minimum) | Contrast audit completed -- terracotta (#C4653A) FAILS for normal text; terracotta-text (#8B4422) PASSES; specific fixes documented |
| A11Y-02 | All images have descriptive alt text | PhoneMockup has `aria-label` prop; SCREENSHOT_ITEMS in constants.ts needs alt text additions; WireframePlaceholder screens need descriptive labels |
| A11Y-03 | Page is fully keyboard-navigable with visible focus indicators | Focus ring `ring-terracotta/50` FAILS 3:1 contrast (1.84:1); must switch to `ring-terracotta-dark` (5.33:1); 4 files use focus-visible |
| TECH-02 | Page uses static generation (SSG) for fast load times | next.config.ts needs `output: 'export'` or default SSG behavior with App Router; verify no dynamic routes |
| TECH-03 | Page loads under 3s on mobile (Lighthouse 90+) | Font preloading via next/font (already done), image optimization via next/image, code splitting, bundle analysis |
| TECH-04 | Page deployed on Vercel with automatic deploys from repository | Vercel CLI v50.4.9 available; GitHub integration for auto-deploy; env var configuration for Web3Forms key |
| TECH-05 | Page has proper meta tags (title, description, Open Graph) for social sharing | Next.js Metadata API in layout.tsx (basic metadata already exists); opengraph-image.tsx for OG image generation; JSON-LD script tag |

</phase_requirements>

## Standard Stack

### Core (Already Installed)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| motion | 12.38.0 | Scroll animations, section reveals | Already in project; `whileInView` prop is the standard approach for scroll-triggered animations [VERIFIED: node_modules] |
| next | 15.5.14 | SSG, Metadata API, OG image generation | Already installed; built-in `next/og` for OG images, Metadata API for SEO [VERIFIED: node_modules] |
| next/font | (built-in) | Font optimization | Already configured with Inter; zero layout shift [VERIFIED: layout.tsx] |
| next/image | (built-in) | Image optimization | Already in use via PhoneMockup/WireframePlaceholder [VERIFIED: codebase] |

### No New Dependencies Needed

All phase requirements can be met with the existing stack. The `next/og` ImageResponse API is built into Next.js 15. Motion's `whileInView` and `MotionConfig` handle all animation needs. The Metadata API handles all SEO.

**No `npm install` required for this phase.**

## Architecture Patterns

### Recommended Approach: AnimateOnScroll Wrapper Component

Create a reusable client component that wraps section content with Motion's `whileInView`:

```tsx
// Source: motion.dev/docs/react-scroll-animations [CITED]
"use client";

import { motion, type Variants } from "motion/react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface AnimateOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function AnimateOnScroll({ children, className, delay = 0 }: AnimateOnScrollProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

[CITED: motion.dev/docs/react-scroll-animations]

### Staggered Children Pattern

For feature cards, how-it-works steps, and FAQ items, use stagger via parent container with `staggerChildren`:

```tsx
// Source: motion.dev/docs/react-animation [CITED]
const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// Parent wraps children, each child uses staggerItem variant
<motion.div
  variants={staggerContainer}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
>
  {items.map(item => (
    <motion.div key={item.id} variants={staggerItem}>
      {/* card content */}
    </motion.div>
  ))}
</motion.div>
```

[CITED: motion.dev/docs/react-animation]

### Reduced Motion: MotionConfig Wrapper

Per D-05/D-06, disable ALL animations when `prefers-reduced-motion` is active:

```tsx
// In layout.tsx or a client wrapper
import { MotionConfig } from "motion/react";

// "user" mode auto-disables transforms but keeps opacity
// For D-05 (disable ALL), use useReducedMotion hook + conditional rendering
```

[CITED: motion.dev/docs/react-accessibility]

Since D-05 says disable ALL animations (not just transforms), use `useReducedMotion()` hook and conditionally skip the motion wrapper entirely, rendering children directly without any transition.

### OG Image Generation via opengraph-image.tsx

```tsx
// src/app/opengraph-image.tsx
import { ImageResponse } from "next/og";

export const runtime = "edge"; // Optional: faster generation
export const alt = "TermPulse -- Learn to Estimate Time Accurately";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex",
        background: "linear-gradient(135deg, #C4653A 0%, #8B4222 100%)",
        // ... layout with TermPulse name, tagline
      }}>
        {/* Branded card content */}
      </div>
    ),
    { ...size }
  );
}
```

[CITED: nextjs.org/docs via web search results]

### JSON-LD Structured Data

```tsx
// In page.tsx or layout.tsx as a <script> tag
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TermPulse",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Android, iOS, Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: "A weekly planner that teaches university students to estimate time accurately.",
};

// In component:
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
```

[CITED: nextjs.org/docs/app/guides/json-ld]

### Metadata API (Expand Existing)

The existing `layout.tsx` already has basic metadata. Expand to include Open Graph and Twitter card fields:

```tsx
export const metadata: Metadata = {
  title: "TermPulse -- Learn to Estimate Time Accurately",
  description: "...",
  openGraph: {
    title: "TermPulse -- Learn to Estimate Time Accurately",
    description: "...",
    url: "https://termpulse.app", // or actual domain
    siteName: "TermPulse",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TermPulse -- Learn to Estimate Time Accurately",
    description: "...",
  },
};
```

[CITED: Next.js Metadata API, already partially in codebase]

### Project Structure Changes

```
src/
├── app/
│   ├── layout.tsx              # Expand metadata, add MotionConfig wrapper
│   ├── page.tsx                # Add JSON-LD script tag
│   ├── opengraph-image.tsx     # NEW: OG image generation
│   └── globals.css             # Add reduced-motion media query fallback
├── components/
│   ├── AnimateOnScroll.tsx      # NEW: Reusable scroll animation wrapper
│   ├── StaggerContainer.tsx    # NEW: Staggered children wrapper (or inline in sections)
│   ├── FeaturesSection.tsx     # Wrap cards in stagger animation
│   ├── HowItWorksSection.tsx   # Wrap steps in stagger animation
│   ├── FAQSection.tsx          # Wrap items in stagger animation
│   ├── Section.tsx             # Possibly wrap with AnimateOnScroll
│   └── ...existing components
└── lib/
    └── constants.ts            # Add alt text for screenshots
```

### Anti-Patterns to Avoid
- **Animating `width`/`height`/`top`/`left`:** These trigger layout recalculation. Only animate `transform` and `opacity` for 60fps performance.
- **Not using `once: true`:** Without it, elements re-animate every time they scroll in/out of view -- wastes CPU and feels janky.
- **Adding motion to SSR components:** Motion components need `"use client"`. The Section wrapper is currently a server component; create a separate client AnimateOnScroll wrapper rather than converting Section itself.
- **Duplicating JSON-LD with hydration:** Place JSON-LD `<script>` in a server component to avoid double-rendering during hydration.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Scroll-triggered animations | IntersectionObserver + manual state | Motion `whileInView` | Handles viewport detection, animation orchestration, reduced motion, and cleanup automatically |
| OG image generation | External service or static image | `next/og` ImageResponse | Built into Next.js, generates at build time for SSG, no external dependency |
| SEO meta tags | Manual `<head>` tags or next-seo | Next.js Metadata API | Native to App Router, handles deduplication, streaming, and type safety |
| Focus ring styles | Custom CSS per component | Shared Tailwind utility class | Consistent across all interactive elements, single source of truth for contrast fix |
| Reduced motion detection | `window.matchMedia` listener | Motion `useReducedMotion()` | Returns reactive boolean, handles SSR safely, cleans up listener |

## Common Pitfalls

### Pitfall 1: Terracotta Contrast Failure (CRITICAL)
**What goes wrong:** The primary `terracotta` color (#C4653A) is used as text color in multiple places but only achieves 3.72:1 contrast on cream -- below WCAG AA's 4.5:1 requirement.
**Why it happens:** Terracotta is a mid-tone warm color; it looks distinct to sighted users but lacks sufficient luminance contrast.
**How to avoid:** Use `terracotta-text` (#8B4422, 6.65:1) or `terracotta-dark` (#A34E28, 5.33:1) for all text. Reserve `terracotta` (#C4653A) for large text (24px+ bold or 18.67px+ regular, which only needs 3:1) or non-text decorative elements.
**Warning signs:** Any `text-terracotta` class on elements smaller than 24px bold text.
**Affected components (from codebase grep):**
- `FeaturesSection.tsx` -- icon color `text-terracotta` (non-text, OK at 3:1 for graphical objects)
- `SignupSection.tsx` -- platform pill border/text uses `text-terracotta` and `border-terracotta`
- `Button.tsx` -- secondary variant uses `text-terracotta` (needs fix to `text-terracotta-dark` or `text-terracotta-text`)
- `Navbar.tsx` -- active link `text-terracotta` (needs fix)
- `FAQItem.tsx` -- Plus icon `text-terracotta` (non-text icon, 3:1 OK)

### Pitfall 2: Focus Ring Invisible (CRITICAL)
**What goes wrong:** Current `ring-terracotta/50` produces an effective color of #E1AE95 on cream -- only 1.84:1 contrast, invisible to many users.
**Why it happens:** 50% opacity on a similar-luminance background washes out.
**How to avoid:** Replace `ring-terracotta/50` with `ring-terracotta-dark` (no opacity). Achieves 5.33:1 on cream, 4.82:1 on cream-dark -- both well above the 3:1 minimum for UI components.
**Affected files:** Button.tsx, FAQItem.tsx, ScreenshotSection.tsx, SignupSection.tsx (4 files).

### Pitfall 3: Motion Components in Server Components
**What goes wrong:** Using `motion.div` or `whileInView` in a server component causes a build error.
**Why it happens:** Motion uses React hooks internally and must run on the client.
**How to avoid:** Create a dedicated `AnimateOnScroll` client component (`"use client"`) and import it into server component sections. Do NOT convert entire section components to client components -- keep data rendering on the server, wrap only the animated container.

### Pitfall 4: Static Export Incompatibility with OG Image Generation
**What goes wrong:** If using `output: 'export'` in next.config.ts, `opengraph-image.tsx` (which uses `next/og` ImageResponse) may not work because it requires a server endpoint.
**Why it happens:** Static export generates only HTML/CSS/JS files. OG image generation needs a runtime.
**How to avoid:** For a Vercel deployment, do NOT use `output: 'export'`. Instead, rely on Next.js default SSG behavior (pages without `getServerSideProps` or dynamic functions are automatically statically generated). Vercel handles this natively. The OG image route will be generated at build time as a static asset.
**Alternative:** If static export is required, generate OG image as a static PNG file in `public/` instead of using `opengraph-image.tsx`.

### Pitfall 5: JSON-LD Double Rendering
**What goes wrong:** When a `<script type="application/ld+json">` is placed in a client component, React hydration renders it twice -- confusing search engine crawlers.
**Why it happens:** Server render + client hydration both emit the script tag.
**How to avoid:** Place JSON-LD in a server component (page.tsx is already a server component).

### Pitfall 6: Missing `viewport` meta on Mobile Lighthouse
**What goes wrong:** Lighthouse mobile score tanks without proper viewport meta tag.
**Why it happens:** Next.js App Router generates this automatically, but custom `<head>` modifications can interfere.
**How to avoid:** Verify `<meta name="viewport">` is present in built HTML. Do not add a manual viewport tag -- Next.js handles it.

## Contrast Audit Results (VERIFIED)

Calculated using WCAG 2.0 relative luminance formula. [VERIFIED: computed programmatically]

| Color Pair | Ratio | AA Normal (4.5:1) | AA Large (3:1) | Used For |
|------------|-------|-------------------|----------------|----------|
| brown (#3D2517) on cream (#FDF6F0) | 13.30 | PASS | PASS | Main body text |
| brown-muted (#7A6355) on cream | 5.24 | PASS | PASS | Subtitle/muted text |
| brown on cream-dark (#F5EAE0) | 12.02 | PASS | PASS | Text on alt sections |
| brown-muted on cream-dark | 4.74 | PASS | PASS | Muted text on alt sections |
| **terracotta (#C4653A) on cream** | **3.72** | **FAIL** | PASS | Links, active states |
| **terracotta on cream-dark** | **3.36** | **FAIL** | PASS | Links on alt sections |
| terracotta-dark (#A34E28) on cream | 5.33 | PASS | PASS | **Use for link text** |
| terracotta-text (#8B4422) on cream | 6.65 | PASS | PASS | **Use for body-level colored text** |
| terracotta-text on cream-dark | 6.01 | PASS | PASS | Colored text on alt sections |
| white on terracotta-dark | 5.71 | PASS | PASS | Primary button text |
| white on terracotta-darker | 7.24 | PASS | PASS | Button hover state |
| **terracotta on white** | **3.99** | **FAIL** | PASS | Card text (if applicable) |
| brown-muted on white | 5.61 | PASS | PASS | Card muted text |

**Focus Ring Contrast:**

| Ring Style | Effective Color | vs Cream | vs Cream-Dark | Meets 3:1? |
|------------|----------------|----------|---------------|------------|
| ring-terracotta/50 (current) | #E1AE95 | 1.84 | 1.66 | NO |
| ring-terracotta (full) | #C4653A | 3.72 | 3.36 | YES (barely) |
| **ring-terracotta-dark (recommended)** | #A34E28 | **5.33** | **4.82** | **YES** |

**Remediation strategy:**
1. Replace all `text-terracotta` on normal-sized text with `text-terracotta-text` (best contrast) or `text-terracotta-dark`
2. Keep `text-terracotta` only for icons/graphical objects (3:1 is sufficient per WCAG 1.4.11)
3. Replace all `ring-terracotta/50` with `ring-terracotta-dark` across 4 component files
4. Verify `border-terracotta` usages -- borders around interactive elements need 3:1 minimum

## Code Examples

### Complete AnimateOnScroll with Reduced Motion Support

```tsx
// src/components/AnimateOnScroll.tsx
// Source: motion.dev/docs/react-scroll-animations + motion.dev/docs/react-accessibility [CITED]
"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface AnimateOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function AnimateOnScroll({ children, className, delay = 0 }: AnimateOnScrollProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### OG Image with Terracotta Gradient

```tsx
// src/app/opengraph-image.tsx
// Source: nextjs.org OG image file convention [CITED]
import { ImageResponse } from "next/og";

export const alt = "TermPulse -- Learn to Estimate Time Accurately";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #C4653A 0%, #8B4222 100%)",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, color: "white" }}>
          TermPulse
        </div>
        <div style={{ fontSize: 32, color: "rgba(255,255,255,0.9)", marginTop: 16 }}>
          Learn to Estimate Time Accurately
        </div>
      </div>
    ),
    { ...size }
  );
}
```

### Expanded Metadata in layout.tsx

```tsx
// Source: Next.js Metadata API [CITED]
export const metadata: Metadata = {
  title: "TermPulse -- Learn to Estimate Time Accurately",
  description:
    "A weekly planner that teaches university students to estimate time accurately. Track how long tasks actually take, see where your estimates were off, and improve week by week.",
  openGraph: {
    title: "TermPulse -- Learn to Estimate Time Accurately",
    description:
      "Track how long tasks actually take. See where your estimates were off. Improve week by week.",
    siteName: "TermPulse",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TermPulse -- Learn to Estimate Time Accurately",
    description:
      "A weekly planner that teaches students to estimate time accurately.",
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `framer-motion` package | `motion` package (import from `motion/react`) | 2024 | Same API, new package name. Old package still works but canonical is `motion`. |
| `next-seo` package | Next.js Metadata API (built-in) | Next.js 13+ App Router | No third-party SEO library needed |
| Manual OG images (static files) | `opengraph-image.tsx` file convention | Next.js 13.3+ | Auto-generated, type-safe, co-located with routes |
| `tailwind.config.js` | `@theme` directive in CSS | Tailwind v4 (Jan 2025) | Config lives in CSS, no JS config file |
| `MotionConfig reducedMotion="user"` (strips transforms only) | `useReducedMotion()` + conditional render (strips ALL animation) | Motion 12.x | D-05 requires ALL animations disabled, not just transforms |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `opengraph-image.tsx` works with default Vercel deployment (non-static-export) for Next.js 15.5.14 | Architecture Patterns / Pitfall 4 | Would need to fall back to static PNG in public/ |
| A2 | `next/og` ImageResponse is available in Next.js 15.5.14 without additional install | Code Examples | May need `@vercel/og` package instead |
| A3 | JSON-LD in a server component does not duplicate on hydration | Pitfall 5 | Would need client-side-only rendering via useEffect |

## Open Questions

1. **Custom domain name**
   - What we know: User will purchase domain; Claude should suggest options
   - What's unclear: Budget, preferred TLD, availability
   - Recommendation: Suggest `termpulse.app`, `termpulse.dev`, `gettermpulse.com` in the plan and let user choose. DNS configuration is standard Vercel CNAME/A record setup.

2. **Real screenshots vs wireframe placeholders**
   - What we know: WireframePlaceholder components are still in use (Phase 3 used placeholders)
   - What's unclear: Whether real screenshots have been provided yet
   - Recommendation: Write alt text for the screenshot labels already in constants.ts. If real images arrive, alt text is ready. If not, wireframe placeholders still need descriptive labels.

3. **Web3Forms API key in Vercel**
   - What we know: D-20 specifies `NEXT_PUBLIC_WEB3FORMS_KEY` as env var name; SignupSection.tsx uses `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`
   - What's unclear: Whether the env var name in code matches what will be set in Vercel
   - Recommendation: Align the env var name during deployment setup. Current code uses `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Build & dev | Yes | v24.8.0 | -- |
| Vercel CLI | Deployment | Yes | 50.4.9 | GitHub integration (preferred) |
| Lighthouse CLI | Performance audit | No | -- | Use Chrome DevTools Lighthouse or PageSpeed Insights web tool |
| Git/GitHub | Auto-deploy | Yes | -- | -- |

**Missing dependencies with no fallback:**
- None -- all critical tools available

**Missing dependencies with fallback:**
- Lighthouse CLI not installed -- use Chrome DevTools Lighthouse tab or web.dev/measure instead

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None detected -- no test infrastructure in project |
| Config file | None |
| Quick run command | N/A |
| Full suite command | N/A |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| ANIM-01 | Sections animate on scroll | manual | Visual inspection in browser | N/A |
| ANIM-02 | No jank on mobile | manual | Lighthouse performance audit via Chrome DevTools | N/A |
| A11Y-01 | WCAG AA contrast | automated | `npx next build` + Lighthouse accessibility audit | N/A |
| A11Y-02 | Images have alt text | automated | Lighthouse accessibility audit catches missing alt | N/A |
| A11Y-03 | Keyboard navigation + focus indicators | manual | Tab through all interactive elements in browser | N/A |
| TECH-02 | SSG | automated | `npx next build` -- verify "Generating static pages" in output | N/A |
| TECH-03 | Lighthouse 90+ mobile | automated | Chrome DevTools Lighthouse or PageSpeed Insights | N/A |
| TECH-04 | Vercel deployment | manual | Verify site loads at deployed URL | N/A |
| TECH-05 | Meta tags + OG | automated | View page source, test with social media debuggers (Facebook, Twitter) | N/A |

### Sampling Rate
- **Per task commit:** `npx next build` (verifies SSG, catches build errors)
- **Per wave merge:** Full Lighthouse audit via Chrome DevTools
- **Phase gate:** Lighthouse 90+ mobile, manual keyboard walkthrough, OG image preview

### Wave 0 Gaps
- No test framework installed -- this phase relies on build verification and manual audits rather than unit tests
- Lighthouse and accessibility audits are the appropriate validation tools for this phase's requirements (visual, performance, accessibility)

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | No | N/A -- no auth on landing page |
| V3 Session Management | No | N/A |
| V4 Access Control | No | N/A |
| V5 Input Validation | Yes (form) | Already implemented in Phase 4 with Zod validation + Web3Forms honeypot |
| V6 Cryptography | No | N/A |

### Known Threat Patterns

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| XSS via form input | Tampering | Zod validation + Web3Forms sanitization (already in place) |
| Env var exposure | Information Disclosure | `NEXT_PUBLIC_` prefix is intentional for client-side API key; Web3Forms keys are designed to be public (domain-restricted) |
| OG image injection | Tampering | Static generation means no user input reaches OG image -- safe by design |

No new security concerns introduced by Phase 5. The OG image, metadata, and animations are all static/build-time artifacts with no user-controlled input paths.

## Sources

### Primary (HIGH confidence)
- Codebase analysis -- all component files, globals.css, constants.ts, package.json, next.config.ts [VERIFIED: direct file reads]
- Contrast ratios -- computed using WCAG 2.0 relative luminance formula [VERIFIED: programmatic calculation]
- Motion library v12.38.0 installed [VERIFIED: node_modules]
- Next.js v15.5.14 installed [VERIFIED: `npx next --version`]
- Vercel CLI v50.4.9 available [VERIFIED: `vercel --version`]

### Secondary (MEDIUM confidence)
- [Motion scroll animations docs](https://motion.dev/docs/react-scroll-animations) -- whileInView API, viewport options
- [Motion accessibility docs](https://motion.dev/docs/react-accessibility) -- MotionConfig reducedMotion, useReducedMotion hook
- [Next.js Metadata API](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image) -- opengraph-image.tsx convention, ImageResponse API
- [Next.js JSON-LD guide](https://nextjs.org/docs/app/guides/json-ld) -- structured data implementation pattern
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) -- WCAG AA requirements reference

### Tertiary (LOW confidence)
- OG image `runtime = "edge"` option for faster generation -- mentioned in web search but may not be needed for build-time generation [ASSUMED: A1]
- `next/og` availability in Next.js 15.5.14 without separate install [ASSUMED: A2]

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all libraries already installed, versions verified
- Architecture: HIGH -- patterns are well-documented in official Motion and Next.js docs
- Accessibility: HIGH -- contrast ratios computed mathematically, clear pass/fail results
- Pitfalls: HIGH -- contrast failures verified empirically, Motion/SSR constraints well-known
- Deployment: MEDIUM -- Vercel standard flow but custom domain depends on user action

**Research date:** 2026-04-04
**Valid until:** 2026-05-04 (stable -- no fast-moving dependencies)
