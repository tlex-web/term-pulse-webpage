---
phase: 2
slug: static-content-sections
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-03
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None (build-only validation) |
| **Config file** | none — no test framework needed for layout-only components |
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
| 02-01-01 | 01 | 1 | HERO-01 | manual-only | Visual inspection (static content) | N/A | ⬜ pending |
| 02-01-02 | 01 | 1 | HERO-02 | manual-only | Visual inspection | N/A | ⬜ pending |
| 02-01-03 | 01 | 1 | HERO-03 | manual-only | Visual inspection | N/A | ⬜ pending |
| 02-01-04 | 01 | 1 | FEAT-01 | smoke | `npm run build` | N/A | ⬜ pending |
| 02-01-05 | 01 | 1 | FEAT-02 | smoke | `npm run build` | N/A | ⬜ pending |
| 02-01-06 | 01 | 1 | HOW-01 | smoke | `npm run build` | N/A | ⬜ pending |
| 02-01-07 | 01 | 1 | HOW-02 | manual-only | Visual inspection | N/A | ⬜ pending |
| 02-01-08 | 01 | 1 | FOOT-01 | smoke | `npm run build` | N/A | ⬜ pending |
| 02-01-09 | 01 | 1 | PROOF-01 | smoke | `npm run build` | N/A | ⬜ pending |
| 02-01-10 | 01 | 1 | CTA-01 | smoke | `npm run build` | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. Phase 2 is layout-only — `npm run build` (TypeScript compilation + Next.js build) is the automated validation gate. No test framework needed.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Headline visible within 5 seconds | HERO-01 | Visual/perceptual — cannot be automated without a browser | Load page, verify headline is visible above the fold |
| Primary CTA button in hero | HERO-02 | Visual position verification | Load page, verify CTA button is visible and clickable |
| Phone mockup renders | HERO-03 | Visual rendering of CSS frame | Load page, verify phone frame and placeholder content display |
| Step connectors visible | HOW-02 | Visual connector rendering | Load page on desktop (horizontal) and mobile (vertical), verify connectors appear |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
