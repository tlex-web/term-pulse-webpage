# Phase 3: Navigation & Interactive Sections - Research

**Researched:** 2026-04-04
**Domain:** React client components -- sticky navigation, CSS scroll-snap carousel, accordion UI
**Confidence:** HIGH

## Summary

Phase 3 adds the first client-side interactive components to the TermPulse landing page: a sticky navigation header with scroll-aware background and active section highlighting, a mobile hamburger menu with full-screen overlay, a horizontal screenshot carousel with device mockups, and an FAQ accordion. All four components require `"use client"` directives.

The existing codebase provides strong foundations: `NAV_ITEMS` and `FAQ_ITEMS` constants are already defined, `PhoneMockup` and `WireframePlaceholder` components exist from Phase 2, the `Button` component supports all needed variants (primary, icon), and the `Section` component handles consistent section wrapping. No new npm packages are needed -- Motion is specified in CLAUDE.md but not yet installed; however the UI-SPEC's carousel and accordion patterns can be implemented with pure CSS transitions (grid-template-rows for accordion, scroll-snap for carousel) without Motion. Motion installation is deferred to Phase 5 (animations).

**Primary recommendation:** Build all four components using native browser APIs (Intersection Observer, CSS scroll-snap, CSS grid-template-rows transitions) with zero new dependencies. Reserve Motion for Phase 5 polish.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- D-01: Sticky header starts transparent over hero, transitions to solid cream background with subtle shadow on scroll
- D-02: Logo area shows text wordmark "TermPulse" (no icon/image logo)
- D-03: Active section highlighting via Intersection Observer -- terracotta underline/text color
- D-04: "Get Early Access" nav CTA rendered as small filled primary Button
- D-05: Nav items from NAV_ITEMS constant in lib/constants.ts
- D-06: Full-screen overlay mobile menu with centered nav links and CTA at bottom
- D-07: Hamburger icon morphs to X with smooth CSS animation
- D-08: Menu fade + slide animation
- D-09: Nav link tap scrolls to section AND closes menu
- D-10: Body scroll locked when menu is open
- D-11: Horizontal carousel showing multiple mockups on desktop, one on mobile
- D-12: Navigation via left/right arrows and dot indicators
- D-13: Reuse PhoneMockup component (may need size variants)
- D-14: Wireframe placeholders with labels until real screenshots provided
- D-15: Swipe gesture support on mobile
- D-16: 3-5 screenshots: planner, time tracking, estimation insights, plus optional screens
- D-17: One-at-a-time accordion expand behavior
- D-18: Plus/minus icon with rotation animation
- D-19: Divider lines between FAQ items
- D-20: FAQ content from FAQ_ITEMS constant
- D-21: Smooth height animation for expand/collapse
- D-22: FAQ section after How It Works, before signup form area

### Claude's Discretion
- Carousel implementation approach (CSS scroll-snap recommended by UI-SPEC)
- Exact transition timings and easing curves
- Scroll offset for anchor links (accounting for 64px navbar height)
- PhoneMockup size scaling for gallery vs hero
- Wireframe placeholder visual style details

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| NAV-01 | Sticky navigation header with logo, anchor links, and CTA button | Intersection Observer scroll-spy pattern, smooth scrollIntoView with offset, existing Button/NAV_ITEMS |
| NAV-02 | Navigation collapses to functional hamburger menu on mobile | Full-screen overlay pattern, body scroll lock via useEffect, CSS morph animation, Escape key handler |
| SHOT-01 | 3-5 real app screenshots on device mockups | CSS scroll-snap carousel, reuse PhoneMockup with size prop, WireframePlaceholder with label prop |
| SHOT-02 | Screenshots showcase planner, time tracking, and estimation insights | SCREENSHOT_ITEMS constant with 5 labels, wireframe placeholders per screen type |
| FAQ-01 | 4-6 expandable/collapsible FAQ items | CSS grid-template-rows 0fr/1fr animation, one-at-a-time state management, existing FAQ_ITEMS (5 items) |
| FAQ-02 | FAQ section positioned after feature/how-it-works content, before signup | Section ordering in page.tsx, id="faq" for anchor navigation |
</phase_requirements>

## Standard Stack

### Core (already installed)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 15.5.14 | Framework | Already installed, project builds clean |
| React | 19.1.0 | UI library | Already installed |
| TypeScript | 5.x | Type safety | Already installed |
| Tailwind CSS | 4.x | Styling | Already installed, CSS-native @theme config |
| lucide-react | 1.7.x | Icons | Already installed. Need: Menu, X, ChevronLeft, ChevronRight, Plus, Minus |

### Not Needed This Phase
| Library | Why Not |
|---------|---------|
| Motion (framer-motion) | UI-SPEC recommends CSS scroll-snap for carousel and CSS grid-template-rows for accordion. Native CSS transitions handle all Phase 3 animations. Motion is for Phase 5 scroll reveals. |
| react-snap-carousel | CSS scroll-snap with manual Intersection Observer provides the same result with zero bundle cost |
| body-scroll-lock | Simple `overflow: hidden` on body + scroll position save/restore is sufficient for this landing page |

**No new packages to install for Phase 3.**

## Architecture Patterns

### Recommended Project Structure
```
src/
  components/
    Navbar.tsx              # NEW: sticky nav, scroll detection, active section
    MobileMenu.tsx          # NEW: full-screen overlay, body scroll lock
    ScreenshotSection.tsx   # NEW: carousel with scroll-snap, arrows, dots
    FAQSection.tsx          # NEW: accordion container, one-at-a-time state
    FAQItem.tsx             # NEW: single accordion item with grid animation
    PhoneMockup.tsx         # MODIFY: add size prop ("default" | "gallery")
    WireframePlaceholder.tsx # MODIFY: add label prop for screen identification
    Button.tsx              # REUSE: nav CTA (primary sm), arrows (icon)
    Section.tsx             # REUSE: wraps screenshot and FAQ sections
    Container.tsx           # REUSE: max-width wrapper inside navbar
  lib/
    constants.ts            # MODIFY: add SCREENSHOTS_HEADING, SCREENSHOT_ITEMS, FAQ_HEADING; update NAV_ITEMS[4].label
    types.ts                # REUSE: NavItem, FAQItem types already defined
    icons.ts                # MODIFY: add Menu, X, ChevronLeft, ChevronRight, Plus, Minus
  app/
    page.tsx                # MODIFY: add Navbar, ScreenshotSection, FAQSection; add id attrs to existing sections
```

### Pattern 1: Scroll-Aware Navbar with Intersection Observer
**What:** Use Intersection Observer to detect (a) when user has scrolled past hero (for background transition) and (b) which section is currently in view (for active link highlighting).
**When to use:** Sticky headers that change appearance on scroll and highlight the current section.

```typescript
// Navbar.tsx - scroll detection pattern
"use client";
import { useState, useEffect, useRef } from 'react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Hero visibility detection for background transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section detection via Intersection Observer
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        // Offset for navbar height (64px) + some margin
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0,
      }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // ... render with conditional classes based on isScrolled and activeSection
}
```

**Key detail:** The `rootMargin` of `-80px 0px -60% 0px` means: shrink the detection zone by 80px from top (accounts for 64px navbar + buffer) and 60% from bottom (so section must be in upper portion of viewport to become "active"). This prevents rapid flashing between sections.

### Pattern 2: CSS Scroll-Snap Carousel with Dot Sync
**What:** Native horizontal scroll with snap points, synced dot indicators via scroll event or Intersection Observer on items.
**When to use:** Image/card carousels that need swipe on mobile + arrow/dot nav on desktop.

```typescript
// ScreenshotSection.tsx - carousel pattern
"use client";
import { useRef, useState, useCallback } from 'react';

export function ScreenshotSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const itemCount = SCREENSHOT_ITEMS.length;

  // Sync active dot with scroll position
  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollLeft = container.scrollLeft;
    const itemWidth = container.scrollWidth / itemCount;
    const index = Math.round(scrollLeft / itemWidth);
    setActiveIndex(index);
  }, [itemCount]);

  // Programmatic scroll for arrows and dots
  const scrollToIndex = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const itemWidth = container.scrollWidth / itemCount;
    container.scrollTo({ left: itemWidth * index, behavior: 'smooth' });
  }, [itemCount]);

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none"
    >
      {/* items with snap-center */}
    </div>
  );
}
```

**Scrollbar hiding CSS (add to globals.css):**
```css
.scrollbar-none {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
```

### Pattern 3: CSS Grid Accordion Height Animation
**What:** Animate from height 0 to auto using `grid-template-rows: 0fr` transitioning to `1fr`.
**When to use:** Expandable content where the height is unknown/dynamic.

```typescript
// FAQItem.tsx - accordion animation pattern
interface FAQItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

export function FAQItem({ item, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-t border-border">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="text-base font-bold text-brown">{item.question}</span>
        {/* Icon with rotation */}
        <span className={cn(
          'transition-transform duration-200',
          isOpen && 'rotate-45'
        )}>
          <Plus className="h-5 w-5 text-terracotta" />
        </span>
      </button>
      {/* Animated content area */}
      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-4 text-base text-brown-muted leading-relaxed">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
```

**Important:** The inner `<div className="overflow-hidden">` is required for the grid-rows trick to work. Without it, content is visible even at 0fr.

### Pattern 4: Body Scroll Lock for Mobile Menu
**What:** Prevent background scrolling when mobile menu overlay is open.
**When to use:** Full-screen overlays/modals.

```typescript
// useBodyScrollLock hook
useEffect(() => {
  if (isOpen) {
    const scrollY = window.scrollY;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollY);
    };
  }
}, [isOpen]);
```

**Why `position: fixed`:** Plain `overflow: hidden` does not prevent scroll on iOS Safari. The `position: fixed` + saved scroll position pattern is the most reliable cross-browser approach without a third-party library.

### Pattern 5: Smooth Scroll with Navbar Offset
**What:** Anchor link navigation that accounts for the fixed 64px navbar.
**When to use:** Any page with sticky header + anchor links.

```typescript
// Click handler for nav links
const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const target = document.querySelector(href);
  if (target) {
    const navbarHeight = 64;
    const offset = 16; // extra breathing room
    const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};
```

**Alternative CSS approach:** Add `scroll-margin-top: 80px` to all section elements. This works with native `<a href="#section">` links and `element.scrollIntoView()`.

### Anti-Patterns to Avoid
- **Scroll event without passive flag:** Always use `{ passive: true }` for scroll listeners to avoid jank.
- **Multiple Intersection Observers:** Use a single observer for all sections in the scroll-spy, not one per section.
- **Animating `height` directly:** `height: 0` to `height: auto` cannot be transitioned in CSS. Use the grid-template-rows trick or Motion's AnimatePresence.
- **`touch-action: none` for scroll lock:** This breaks all touch interaction. Use the position-fixed pattern instead.
- **Forgetting to disconnect observers:** Always return cleanup functions from useEffect.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Scrollbar hiding | Custom JS scroll logic | CSS `scrollbar-width: none` + webkit pseudo-element | Pure CSS, no JS needed |
| Swipe gestures | Touch event handlers | CSS `scroll-snap-type: x mandatory` | Native browser scroll handles all touch/mouse/trackpad |
| Height 0-to-auto animation | JavaScript height measurement | CSS `grid-template-rows: 0fr/1fr` | Pure CSS, GPU-accelerated, no layout thrash |
| Active section detection | Manual scroll position calculation | Intersection Observer API | Async, performant, handles edge cases |
| Focus trap in mobile menu | Manual keydown tab tracking | Sequential focus order within overlay + inert attribute on background | Simpler, more robust |

**Key insight:** This phase's interactivity is well-served by native browser APIs. CSS scroll-snap, Intersection Observer, and CSS grid transitions cover all requirements without new dependencies.

## Common Pitfalls

### Pitfall 1: iOS Safari Body Scroll Lock
**What goes wrong:** Setting `overflow: hidden` on `<body>` does not prevent scrolling on iOS Safari.
**Why it happens:** iOS Safari has a separate viewport scroll mechanism that ignores body overflow.
**How to avoid:** Use the `position: fixed` + saved scroll position pattern (documented above in Pattern 4).
**Warning signs:** Mobile menu works on desktop Chrome but body still scrolls on iPhone.

### Pitfall 2: Intersection Observer rootMargin Calibration
**What goes wrong:** Active section highlighting flickers rapidly or highlights wrong section.
**Why it happens:** rootMargin values don't account for navbar height, or threshold is too sensitive.
**How to avoid:** Use rootMargin `-80px 0px -60% 0px` (top margin slightly larger than navbar, bottom margin large to prefer upper sections). Test with sections of varying heights.
**Warning signs:** The last nav link never becomes active, or two links appear active simultaneously.

### Pitfall 3: Carousel Scroll-to-Index Calculation
**What goes wrong:** Arrow/dot navigation scrolls to wrong position on different screen sizes.
**Why it happens:** Item widths vary by breakpoint. Calculating `scrollWidth / itemCount` may be off due to gaps.
**How to avoid:** Query the actual scroll position of child elements via `children[index].offsetLeft` rather than calculating from total width.
**Warning signs:** Dots and visible items get out of sync after resizing the browser.

### Pitfall 4: Hydration Mismatch with Scroll State
**What goes wrong:** Next.js hydration warning because server renders `isScrolled=false` but client may have scroll position > 0 on page restore.
**Why it happens:** Server has no scroll context. If user navigates back, browser may restore scroll position before React hydrates.
**How to avoid:** Initialize scroll state in useEffect (not useState initializer). Use `suppressHydrationWarning` only as last resort.
**Warning signs:** Console warnings about hydration mismatch in development.

### Pitfall 5: Missing Section IDs on Existing Components
**What goes wrong:** Anchor links don't scroll anywhere because existing sections lack `id` attributes.
**Why it happens:** Phase 2 sections (Features, How It Works) already have `id` props set on their `<Section>` elements. Hero section does NOT have an `id`. The signup section does not exist yet (Phase 4).
**How to avoid:** Verify all sections referenced by NAV_ITEMS have matching `id` attributes. For "Sign Up" (href="#signup"), the target section doesn't exist yet -- the nav link should either be disabled or scroll to footer area until Phase 4 adds the form.
**Warning signs:** Clicking a nav link does nothing or scrolls to wrong position.

### Pitfall 6: Accordion Icon Animation Choice
**What goes wrong:** Using separate Plus/Minus icons with opacity crossfade causes layout shift or double-icon flash.
**Why it happens:** Swapping icons changes the DOM element, causing a brief flash.
**How to avoid:** Use a single Plus icon with `rotate-45` transform to create an X/close appearance, OR use a single icon that rotates 180deg. The UI-SPEC suggests rotation animation which aligns with single-icon approach.
**Warning signs:** Brief flicker when expanding/collapsing FAQ items.

## Code Examples

### Existing Section IDs (verified in codebase)
```typescript
// FeaturesSection.tsx -- already has id="features"
<Section id="features" background="primary">

// HowItWorksSection.tsx -- already has id="how-it-works"
<Section id="how-it-works" background="secondary">

// HeroSection.tsx -- NO id attribute (not in NAV_ITEMS, not needed)
// page.tsx <main> -- needs id="main" for skip-nav link
```

### New Constants to Add (from UI-SPEC)
```typescript
// src/lib/constants.ts -- additions
export const SCREENSHOTS_HEADING = {
  title: 'See TermPulse in action',
  subtitle: 'Real screens from the app -- planner, tracking, and insights at a glance.',
} as const;

export const SCREENSHOT_ITEMS = [
  { label: 'Weekly Planner' },
  { label: 'Time Tracking' },
  { label: 'Estimation Insights' },
  { label: 'Task Detail' },
  { label: 'Settings' },
] as const;

export const FAQ_HEADING = {
  title: 'Frequently asked questions',
} as const;
```

### NAV_ITEMS Update (from UI-SPEC)
```typescript
// Change NAV_ITEMS[4].label from "Sign Up" to "Get Early Access"
{ label: 'Get Early Access', href: '#signup' },
```

### New Icons Needed in icons.ts
```typescript
import {
  // existing...
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
} from 'lucide-react';

// Add to iconMap:
Menu, X, ChevronLeft, ChevronRight, Plus, Minus,
```

### PhoneMockup Size Variant Pattern
```typescript
// PhoneMockup.tsx modification
interface PhoneMockupProps {
  children: React.ReactNode;
  size?: 'default' | 'gallery';
  className?: string;
}

const sizeClasses = {
  default: 'w-[220px] md:w-[280px] lg:w-auto lg:max-h-[min(520px,70vh)] lg:aspect-[9/19.5]',
  gallery: 'w-[200px] md:w-[240px] lg:w-[260px] aspect-[9/19.5]',
};
```

### WireframePlaceholder Label Pattern
```typescript
// WireframePlaceholder.tsx modification
interface WireframePlaceholderProps {
  label?: string;
}

export function WireframePlaceholder({ label }: WireframePlaceholderProps) {
  return (
    <div aria-hidden="true" className="flex h-full flex-col gap-3 p-4">
      {/* ...existing wireframe elements... */}
      {label && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-medium text-brown/40">{label}</span>
        </div>
      )}
    </div>
  );
}
```

### scroll-margin-top for Anchor Offset
```css
/* Add to globals.css */
section[id] {
  scroll-margin-top: 80px;
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| JS scroll event for active nav | Intersection Observer | Widely adopted 2020+ | Async, no main-thread scroll jank |
| JS-based carousel (Slick, Swiper) | CSS scroll-snap native | Browser support universal 2022+ | Zero-dependency, native swipe, GPU-accelerated |
| `max-height` hack for accordion | `grid-template-rows: 0fr/1fr` | CSS Grid Level 2, 2023+ | True height: auto animation, no arbitrary max-height |
| body-scroll-lock library | `position: fixed` pattern | 2023+ (library unmaintained) | No dependency, handles iOS Safari |
| `::scroll-marker` CSS pseudo | Available in Chrome 135+ | March 2025 | Native carousel dots in CSS -- BUT not yet in Firefox/Safari, cannot use for production |

**Note on `::scroll-marker`:** This new CSS feature enables native carousel pagination dots without JavaScript. Chrome 135+ supports it (March 2025), but Firefox and Safari do not yet. Not production-ready for a landing page targeting all browsers.

## Open Questions

1. **Signup section target for "Get Early Access" nav link**
   - What we know: The `#signup` anchor target does not exist yet (Phase 4)
   - What's unclear: Should the link be disabled, or scroll to footer area temporarily?
   - Recommendation: Keep the link functional -- it scrolls to where the signup form will be (near footer). Phase 4 will add the actual `id="signup"` section. For now, either scroll to footer or add a temporary `id="signup"` on the footer section.

2. **Carousel item width calculation across breakpoints**
   - What we know: Mobile shows 1 item, tablet 2-3, desktop 3
   - What's unclear: Exact pixel widths for clean snap alignment at all breakpoints
   - Recommendation: Use `scroll-snap-align: center` on each item with responsive width classes. Calculate item offset from `children[index].offsetLeft` for programmatic scrolling rather than math.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None currently installed |
| Config file | none -- see Wave 0 |
| Quick run command | `npx jest --passWithNoTests` (if installed) |
| Full suite command | `npm run build` (type-checking + compilation) |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| NAV-01 | Sticky nav renders with logo, links, CTA | smoke (build) | `npm run build` | N/A |
| NAV-02 | Hamburger menu opens/closes on mobile | manual | Manual browser test at mobile viewport | N/A |
| SHOT-01 | Screenshot carousel renders 5 device mockups | smoke (build) | `npm run build` | N/A |
| SHOT-02 | Carousel items labeled with correct screen names | smoke (build) | `npm run build` | N/A |
| FAQ-01 | FAQ items expand/collapse one at a time | manual | Manual browser test | N/A |
| FAQ-02 | FAQ section positioned after How It Works | smoke (build) | `npm run build` | N/A |

### Sampling Rate
- **Per task commit:** `npm run build` (catches TypeScript errors, missing imports, broken JSX)
- **Per wave merge:** `npm run build` + manual visual check at 375px and 1280px viewports
- **Phase gate:** Full build green + all 6 requirements manually verified

### Wave 0 Gaps
- No test framework installed (project has no test infrastructure)
- All Phase 3 components are interactive/visual -- best validated via build success + manual browser testing
- Consider adding Jest/Vitest in Phase 5 if the project grows, but it's not blocking for Phase 3

*(Given this is a landing page with purely visual/interactive components, `npm run build` as the automated gate is pragmatic. Complex test infrastructure would cost more than it saves at this scale.)*

## Sources

### Primary (HIGH confidence)
- Codebase inspection: `src/components/`, `src/lib/constants.ts`, `src/lib/types.ts`, `src/app/page.tsx` -- verified existing patterns, section IDs, component APIs
- `package.json` -- confirmed installed packages (no Motion yet), Next.js 15.5.14, React 19.1.0
- `npm run build` -- confirmed clean build with zero errors
- [CSS-Tricks: CSS Grid Can Do Auto Height Transitions](https://css-tricks.com/css-grid-can-do-auto-height-transitions/) -- grid-template-rows technique
- [MDN Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) -- scroll-spy pattern

### Secondary (MEDIUM confidence)
- [Nolan Lawson: Building a Modern Carousel with CSS Scroll Snap](https://nolanlawson.com/2019/02/10/building-a-modern-carousel-with-css-scroll-snap-smooth-scrolling-and-pinch-zoom/) -- scroll-snap carousel pattern
- [30 Seconds of Code: useBodyScrollLock](https://www.30secondsofcode.org/react/s/use-body-scroll-lock/) -- body scroll lock hook pattern
- [Maxime Heckel: Scrollspy Demystified](https://blog.maximeheckel.com/posts/scrollspy-demystified/) -- Intersection Observer rootMargin calibration
- [Giorgiosaud: CSS Carousels 2026](https://www.giorgiosaud.io/notebook/css-carousels-2026) -- native ::scroll-marker status (not production-ready)

### Tertiary (LOW confidence)
- None -- all findings verified against official APIs or codebase inspection

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- no new packages, all existing deps verified in package.json
- Architecture: HIGH -- patterns use well-documented browser APIs (IntersectionObserver, scroll-snap, CSS Grid)
- Pitfalls: HIGH -- iOS scroll lock and hydration issues are well-documented across multiple sources
- Code examples: HIGH -- verified against existing codebase patterns (cn utility, Section/Button APIs, constant structure)

**Research date:** 2026-04-04
**Valid until:** 2026-05-04 (stable -- browser APIs don't change rapidly)
