---
phase: 1
slug: foundation-design-system
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-03
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None (greenfield -- build verification only) |
| **Config file** | none -- Wave 0 installs create-next-app defaults |
| **Quick run command** | `npm run build` |
| **Full suite command** | `npm run build && npm run lint` |
| **Estimated runtime** | ~15 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run build`
- **After every plan wave:** Run `npm run build && npm run lint`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | TECH-01 | smoke | `npm run build` | ❌ W0 | ⬜ pending |
| 01-02-01 | 02 | 1 | VIS-01 | manual | Visual inspection | ❌ W0 | ⬜ pending |
| 01-02-02 | 02 | 1 | VIS-02 | manual | DevTools computed style | ❌ W0 | ⬜ pending |
| 01-03-01 | 03 | 2 | VIS-03 | manual | Browser responsive mode (320px/768px/1920px) | ❌ W0 | ⬜ pending |
| 01-03-02 | 03 | 2 | VIS-04 | manual | DevTools element inspector | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `npm run build` succeeds after create-next-app scaffold
- [ ] `npm run lint` succeeds with default ESLint config

*No test framework needed for Phase 1 -- all requirements are visual/structural and verified via build success + manual inspection.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Terracotta palette renders correctly | VIS-01 | Visual perception -- colors must match TermPulse brand | Open page, compare header/CTA colors to #C4653A/#A34E28 |
| Inter font loads with correct weights | VIS-02 | Typography requires visual confirmation | Check DevTools computed font-family shows Inter, weights 400/700 |
| Responsive layout 320px-1920px | VIS-03 | Layout fluidity requires visual inspection at breakpoints | Resize viewport to 320px, 768px, 1024px, 1920px -- verify no overflow/collapse |
| 48px touch targets on mobile | VIS-04 | Touch target size needs measurement | At 320px viewport, inspect Button/interactive elements -- min-height/width >= 48px |
| WCAG AA contrast on muted text | VIS-01 | Contrast ratio needs calculation tool | Verify #7A6355 on #FDF6F0 >= 4.5:1 using contrast checker |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
