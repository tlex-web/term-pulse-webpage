---
phase: 4
slug: signup-form-integration
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-04
---

# Phase 4 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None — manual validation via `npm run dev` |
| **Config file** | none — no test framework installed |
| **Quick run command** | `npm run dev` (visual check) |
| **Full suite command** | `npm run build` (type + build check) |
| **Estimated runtime** | ~15 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run build` (catches type errors, broken imports)
- **After every plan wave:** Run `npm run dev` + manual form interaction test
- **Before `/gsd-verify-work`:** Full build green + manual form submission test
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 4-01-01 | 01 | 1 | FORM-01 | — | N/A | build | `npm run build` | ✅ | ⬜ pending |
| 4-01-02 | 01 | 1 | FORM-02 | — | N/A | build | `npm run build` | ✅ | ⬜ pending |
| 4-01-03 | 01 | 1 | FORM-05 | T-4-01 | Honeypot hidden from visual users, catches bots | manual (DOM) | — | N/A | ⬜ pending |
| 4-01-04 | 01 | 1 | FORM-03 | — | N/A | manual (network) | — | N/A | ⬜ pending |
| 4-01-05 | 01 | 1 | FORM-04 | — | N/A | manual (visual) | — | N/A | ⬜ pending |
| 4-01-06 | 01 | 1 | A11Y-04 | — | Labels and ARIA present | manual (DOM) | — | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

*Existing infrastructure covers build verification. No test framework needed for Phase 4 — this is a single-form landing page where manual testing is appropriate.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Form renders with all fields | FORM-01 | Visual layout check | Open dev server, navigate to signup section, verify email input, platform pills, interest textarea visible |
| Inline validation errors appear | FORM-02 | Interaction + visual | Submit empty form, verify email error appears below field with aria-describedby |
| Web3Forms receives submission | FORM-03 | External API call | Submit form with valid data, check Web3Forms dashboard or email inbox |
| Success confirmation displays | FORM-04 | Interaction + animation | Submit valid form, verify form fades out and success message appears in-place |
| Honeypot field hidden | FORM-05 | DOM inspection | Inspect page source, verify botcheck input exists but is not visible |
| Screen reader accessibility | A11Y-04 | Assistive tech | Check labels, aria-describedby on errors, role attributes with screen reader or axe DevTools |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: build check after every commit
- [x] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
