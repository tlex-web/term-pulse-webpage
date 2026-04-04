---
phase: 3
slug: navigation-interactive-sections
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-04
---

# Phase 3 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest 29.x / React Testing Library (via Next.js) |
| **Config file** | jest.config.js or next.config built-in |
| **Quick run command** | `npm test -- --watchAll=false` |
| **Full suite command** | `npm test -- --watchAll=false --coverage` |
| **Estimated runtime** | ~15 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm test -- --watchAll=false`
- **After every plan wave:** Run `npm test -- --watchAll=false --coverage`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 03-01-01 | 01 | 1 | NAV-01 | integration | `grep -r "sticky\|fixed" src/components/Navbar` | ❌ W0 | ⬜ pending |
| 03-01-02 | 01 | 1 | NAV-02 | integration | `grep -r "MobileMenu\|hamburger" src/components` | ❌ W0 | ⬜ pending |
| 03-02-01 | 02 | 1 | SHOT-01, SHOT-02 | visual | `grep -r "ScreenshotSection\|screenshot" src/components` | ❌ W0 | ⬜ pending |
| 03-03-01 | 03 | 1 | FAQ-01, FAQ-02 | integration | `grep -r "FAQSection\|FAQItem\|accordion" src/components` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] Test infrastructure check — verify `npm test` runs successfully
- [ ] Component test stubs for Navbar, MobileMenu, ScreenshotSection, FAQSection

*If no test framework detected, install @testing-library/react and jest via next.js defaults.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Sticky nav visual behavior on scroll | NAV-01 | Requires scroll interaction in real browser | Scroll page, verify nav stays fixed at top |
| Hamburger menu open/close on mobile | NAV-02 | Touch/click interaction on small viewport | Resize to mobile, tap hamburger, verify menu opens/closes |
| Screenshot carousel snap behavior | SHOT-01 | CSS scroll-snap visual verification | Swipe/scroll carousel, verify items snap to center |
| FAQ accordion expand/collapse animation | FAQ-01 | CSS transition visual verification | Click FAQ item, verify smooth expand/collapse |
| iOS Safari body scroll lock | NAV-02 | iOS-specific behavior | Open mobile menu on iOS Safari, verify background doesn't scroll |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
