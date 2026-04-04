# Phase 3: Navigation & Interactive Sections - Context

**Gathered:** 2026-04-04
**Status:** Ready for planning

<domain>
## Phase Boundary

Build the sticky navigation header with anchor links and mobile hamburger menu, an app screenshot carousel with device mockups, and an expandable FAQ accordion. These are the interactive/client-side components that complement the static content sections from Phase 2.

</domain>

<decisions>
## Implementation Decisions

### Navigation Header
- **D-01:** Sticky header that starts transparent over the hero section, transitions to solid cream background with subtle shadow on scroll
- **D-02:** Logo area shows a text wordmark "TermPulse" (no icon/image logo needed)
- **D-03:** Active section highlighting — the current section's nav link gets a terracotta underline or text color change as the user scrolls (Intersection Observer based)
- **D-04:** "Sign Up" nav item rendered as a small filled primary Button (using existing Button component), other items are text links
- **D-05:** Nav items sourced from NAV_ITEMS constant in lib/constants.ts (already defined: Features, How it Works, Screenshots, FAQ, Sign Up)

### Mobile Menu
- **D-06:** Full-screen overlay menu with centered nav links and Sign Up CTA button at bottom
- **D-07:** Hamburger icon morphs to X with smooth CSS animation when menu opens
- **D-08:** Menu appears/disappears with fade + slide animation
- **D-09:** Tapping a nav link scrolls to section AND closes the menu
- **D-10:** Body scroll locked when menu is open

### Screenshot Gallery
- **D-11:** Horizontal carousel/slider showing device mockups — shows multiple on desktop, one at a time on mobile
- **D-12:** Navigation via left/right arrows and dot indicators below
- **D-13:** Reuse existing PhoneMockup component from hero section (may need size variants for gallery context)
- **D-14:** Placeholder strategy: labeled wireframe screens inside phone frames with labels like "Weekly Planner", "Time Tracking", "Estimation Insights" until real screenshots are provided
- **D-15:** Swipe gesture support on mobile for carousel navigation
- **D-16:** 3-5 screenshots planned showcasing: planner view, time tracking, estimation insights, and 1-2 additional screens

### FAQ Accordion
- **D-17:** One-at-a-time expand behavior — opening one item closes the previously open item
- **D-18:** Plus/minus (+/-) icon indicates expand/collapse state, with smooth rotation animation
- **D-19:** Divider lines between FAQ items for clean visual separation
- **D-20:** FAQ content sourced from FAQ_ITEMS constant in lib/constants.ts (already defined: 5 Q&A pairs)
- **D-21:** Smooth height animation for expand/collapse transitions
- **D-22:** FAQ section positioned after How It Works section, before the signup form area (per REQUIREMENTS FAQ-02)

### Claude's Discretion
- Carousel implementation approach (CSS scroll-snap, custom JS, or lightweight library)
- Exact transition timings and easing curves for all animations
- Scroll offset for anchor link navigation (accounting for sticky header height)
- PhoneMockup size scaling for gallery vs hero contexts
- Wireframe placeholder visual style details

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Vision, constraints, visual identity, tech decisions
- `.planning/REQUIREMENTS.md` — All v1 requirements with IDs (Phase 3: NAV-01, NAV-02, SHOT-01, SHOT-02, FAQ-01, FAQ-02)
- `.planning/ROADMAP.md` — Phase details, success criteria, dependency chain

### Prior Phase Context
- `.planning/phases/01-foundation-design-system/01-CONTEXT.md` — Design system decisions (palette, typography, component primitives, constants structure)
- `.planning/phases/02-static-content-sections/02-CONTEXT.md` — Content section decisions (hero layout, PhoneMockup, feature cards, how-it-works, footer)

### Existing Code
- `src/components/PhoneMockup.tsx` — Phone frame component to reuse for screenshot gallery
- `src/components/Button.tsx` — Polymorphic button for nav CTA
- `src/components/Section.tsx` — Section wrapper for screenshot and FAQ sections
- `src/lib/constants.ts` — NAV_ITEMS and FAQ_ITEMS already defined
- `src/lib/types.ts` — NavItem and FAQItem types already defined
- `src/lib/icons.ts` — Icon mapping utility for lucide-react

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `PhoneMockup` component: phone bezel/frame from hero — reuse for screenshot gallery mockups
- `WireframePlaceholder` component: existing wireframe style from hero — adapt for gallery placeholders
- `Button` component: polymorphic (renders as link when href provided) — use for nav CTA
- `Section` component: alternating backgrounds, Container integration — use for screenshot and FAQ sections
- `NAV_ITEMS` constant: 5 items already defined with labels and anchor hrefs
- `FAQ_ITEMS` constant: 5 Q&A pairs already written
- `cn()` utility: className merging for conditional Tailwind classes
- `icons.ts`: lucide-react icon mapping utility

### Established Patterns
- Content from constants, no hardcoded text in components
- Tailwind utility classes with `cn()` for conditional styling
- Custom color tokens: `text-brown`, `text-terracotta`, `bg-cream`, `bg-cream-dark`, `bg-terracotta-dark`
- Alternating section backgrounds (cream/cream-dark) via Section `background` prop
- Components accept optional `className` prop for overrides

### Integration Points
- `src/app/page.tsx`: new components (Navbar, ScreenshotSection, FAQSection) need to be added to the page composition
- Navbar sits outside/above the main content flow (fixed/sticky positioning)
- Section id attributes needed on existing sections for anchor link navigation (e.g., `id="features"`, `id="how-it-works"`)
- Screenshot section slots between existing content sections
- FAQ section slots after How It Works, before footer area

</code_context>

<specifics>
## Specific Ideas

- Navigation transparency-to-solid transition should feel smooth (not abrupt) — matches the warm, inviting aesthetic
- Mobile menu should feel premium — full-screen overlay with generous spacing between links
- Screenshot carousel should let the app speak for itself — device mockups keep focus on the screenshots
- FAQ should feel approachable — the plus/minus pattern with divider lines keeps it clean and scannable

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-navigation-interactive-sections*
*Context gathered: 2026-04-04*
