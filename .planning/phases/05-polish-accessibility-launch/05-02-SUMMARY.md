---
phase: 05-polish-accessibility-launch
plan: 02
subsystem: animations
tags: [scroll-reveal, stagger, reduced-motion, motion-library]
dependency_graph:
  requires: []
  provides: [AnimateOnScroll, StaggerContainer, StaggerItem, scroll-animations]
  affects: [FeaturesSection, HowItWorksSection, FAQSection, HeroSection, SocialProofBar]
tech_stack:
  added: []
  patterns: [useReducedMotion, whileInView, staggerChildren, GPU-composited-animation]
key_files:
  created:
    - src/components/AnimateOnScroll.tsx
  modified:
    - src/components/FeaturesSection.tsx
    - src/components/HowItWorksSection.tsx
    - src/components/FAQSection.tsx
    - src/components/HeroSection.tsx
    - src/components/SocialProofBar.tsx
decisions:
  - Width classes placed on AnimateOnScroll className prop (not nested div) to preserve flex layout sizing in HeroSection
metrics:
  duration: 4min
  completed: 2026-04-05
  tasks: 2
  files: 6
---

# Phase 05 Plan 02: Scroll-Reveal & Stagger Animations Summary

Scroll-triggered fade-up animations on all content sections with staggered child entrance for feature cards, how-it-works steps, and FAQ items using Motion library's whileInView and staggerChildren, with full prefers-reduced-motion support via useReducedMotion.

## What Was Done

### Task 1: Create AnimateOnScroll wrapper component with reduced motion support
**Commit:** `56f52a8`

Created `src/components/AnimateOnScroll.tsx` exporting three components:
- **AnimateOnScroll** -- section-level fade-up (opacity 0->1, y 24->0, 600ms ease-out, viewport once:true amount:0.2)
- **StaggerContainer** -- parent wrapper triggering 80ms stagger between children on scroll
- **StaggerItem** -- individual child with 500ms fade-up (opacity 0->1, y 20->0)

All three check `useReducedMotion()` and render plain `<div>` when prefers-reduced-motion is active. Only transform and opacity are animated (GPU-composited, no layout recalc).

### Task 2: Integrate scroll animations into section components
**Commit:** `479a36e`

Updated 5 section components:
- **FeaturesSection** -- heading wrapped in AnimateOnScroll, card grid converted to StaggerContainer/StaggerItem
- **HowItWorksSection** -- heading wrapped in AnimateOnScroll, desktop and mobile step layouts converted to StaggerContainer/StaggerItem
- **FAQSection** -- heading wrapped in AnimateOnScroll, FAQ items converted to StaggerContainer/StaggerItem
- **HeroSection** -- text column wrapped in AnimateOnScroll, mockup column wrapped with 0.2s delay; width classes moved to AnimateOnScroll className for correct flex layout
- **SocialProofBar** -- inner content wrapped in AnimateOnScroll

All five components now have `"use client"` directive (FAQSection already had it). Build passes cleanly.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed HeroSection flex layout broken by animation wrapper**
- **Found during:** Task 2
- **Issue:** Wrapping text and mockup columns in AnimateOnScroll added an unsized intermediate div, breaking the flex parent's width distribution (lg:w-[55%] and lg:w-[45%] were on inner divs invisible to flex parent)
- **Fix:** Moved width/layout classes to AnimateOnScroll's className prop so the motion.div itself participates in flex layout
- **Files modified:** src/components/HeroSection.tsx
- **Commit:** 479a36e

## Decisions Made

| Decision | Rationale |
|----------|-----------|
| Width classes on AnimateOnScroll className | AnimateOnScroll renders a wrapper div; flex sizing classes must be on that wrapper, not nested inside it, to participate in the flex layout |

## Verification

- `npx next build` succeeds (static prerender, 101 kB page bundle)
- All 5 section components import from AnimateOnScroll
- AnimateOnScroll.tsx exports all 3 components (AnimateOnScroll, StaggerContainer, StaggerItem)
- Reduced motion path returns plain divs (verified by code inspection -- all 3 components check shouldReduceMotion)
- Only transform (y) and opacity animated -- GPU-composited properties only

## Self-Check: PASSED

- All 6 files verified present on disk
- Both commit hashes (56f52a8, 479a36e) verified in git log
