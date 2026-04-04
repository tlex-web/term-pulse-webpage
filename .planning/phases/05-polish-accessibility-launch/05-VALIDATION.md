---
phase: 5
slug: polish-accessibility-launch
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-04
---

# Phase 5 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None — build verification + Lighthouse audits |
| **Config file** | None |
| **Quick run command** | `npx next build` |
| **Full suite command** | `npx next build` + Lighthouse audit |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx next build`
- **After every plan wave:** Run `npx next build` + Lighthouse accessibility audit
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 5-01-01 | 01 | 1 | A11Y-01 | — | N/A | automated | `npx next build` (contrast fixed in code) | ❌ W0 | ⬜ pending |
| 5-01-02 | 01 | 1 | A11Y-02 | — | N/A | automated | `npx next build` (alt text in code) | ❌ W0 | ⬜ pending |
| 5-01-03 | 01 | 1 | A11Y-03 | — | N/A | manual | Tab through all interactive elements | N/A | ⬜ pending |
| 5-02-01 | 02 | 1 | ANIM-01 | — | N/A | manual | Visual inspection in browser | N/A | ⬜ pending |
| 5-02-02 | 02 | 1 | ANIM-02 | — | N/A | manual | Lighthouse performance audit | N/A | ⬜ pending |
| 5-03-01 | 03 | 2 | TECH-05 | — | N/A | automated | View page source for meta tags | N/A | ⬜ pending |
| 5-03-02 | 03 | 2 | TECH-02 | — | N/A | automated | `npx next build` — verify "Generating static pages" | N/A | ⬜ pending |
| 5-03-03 | 03 | 2 | TECH-03 | — | N/A | automated | Lighthouse mobile performance 90+ | N/A | ⬜ pending |
| 5-04-01 | 04 | 3 | TECH-04 | — | N/A | manual | Verify site loads at deployed URL | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- No test framework needed — this phase relies on build verification (`npx next build`) and Lighthouse audits
- Existing infrastructure covers all automated phase requirements

*Existing infrastructure covers all phase requirements.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Scroll animations visible | ANIM-01 | Visual effect requires browser rendering | Open page, scroll through sections, verify fade-up reveals |
| No jank on mobile | ANIM-02 | Performance requires real device/throttling | Run Lighthouse with mobile throttling, check for layout shifts |
| Keyboard navigation | A11Y-03 | Interactive behavior requires manual tabbing | Tab through all elements, verify visible focus indicators |
| Vercel deployment | TECH-04 | Requires live URL verification | Visit deployed URL, confirm page loads |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
