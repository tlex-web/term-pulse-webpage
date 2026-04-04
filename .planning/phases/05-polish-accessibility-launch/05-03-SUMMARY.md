---
phase: 05-polish-accessibility-launch
plan: 03
subsystem: seo-metadata
tags: [seo, open-graph, json-ld, ssg, metadata]
dependency_graph:
  requires: [05-01, 05-02]
  provides: [og-metadata, og-image, json-ld, ssg-verification]
  affects: [layout.tsx, page.tsx]
tech_stack:
  added: [next/og ImageResponse]
  patterns: [file-convention OG image, JSON-LD structured data]
key_files:
  created:
    - src/app/opengraph-image.tsx
  modified:
    - src/app/layout.tsx
    - src/app/page.tsx
decisions:
  - Added metadataBase URL to resolve OG image paths correctly (Rule 2 auto-fix)
metrics:
  duration: 2min
  completed: "2026-04-05"
  tasks_completed: 2
  tasks_total: 2
  files_changed: 3
---

# Phase 05 Plan 03: SEO, Metadata & SSG Summary

Complete OG metadata, branded OG image generation, and JSON-LD structured data with verified static generation.

## Task Results

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Expand metadata in layout.tsx and create OG image generator | 131fc35 | src/app/layout.tsx, src/app/opengraph-image.tsx |
| 2 | Add JSON-LD structured data and verify SSG | ae6a981 | src/app/page.tsx |

## What Was Done

### Task 1: SEO Metadata and OG Image
- Expanded `metadata` export in layout.tsx with Open Graph fields (title, description, siteName, type, locale), Twitter card fields (summary_large_image), and robots directive (index, follow)
- Title updated to use em dash character between "TermPulse" and "Learn"
- Created `opengraph-image.tsx` using Next.js file convention for automatic OG image generation
- OG image renders a 1200x630 PNG with terracotta-to-darker gradient (#C4653A to #8B4222), white "TermPulse" heading, and tagline

### Task 2: JSON-LD and SSG Verification
- Added JSON-LD structured data script tag to page.tsx identifying TermPulse as a free SoftwareApplication (EducationalApplication category)
- Script tag placed before Navbar in server component to avoid hydration duplication
- Build output confirms all routes are statically generated (circle icon, not lambda)
- next.config.ts left unchanged (no `output: 'export'`)

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing Critical] Added metadataBase to layout.tsx**
- **Found during:** Task 1
- **Issue:** Build warned that metadataBase was not set, causing OG image URLs to resolve against localhost:3000 instead of the production domain
- **Fix:** Added `metadataBase: new URL("https://term-pulse.web.app")` to metadata export
- **Files modified:** src/app/layout.tsx
- **Commit:** 131fc35

## Verification Results

- `npx next build` succeeds with no errors
- All routes show as static (circle icon): `/`, `/_not-found`, `/opengraph-image`
- layout.tsx contains openGraph, twitter, and robots metadata objects
- opengraph-image.tsx exports Image function with ImageResponse
- page.tsx contains JSON-LD with SoftwareApplication schema
- next.config.ts does NOT contain `output: 'export'`

## Self-Check: PASSED

- All 3 files exist on disk
- Both commits (131fc35, ae6a981) found in git log
