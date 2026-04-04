# Phase 4: Signup Form & Integration - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-04
**Phase:** 04-signup-form-integration
**Areas discussed:** Form section layout, Platform selector style, Success experience, Spam protection approach

---

## Form Section Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Split layout | Left: motivational text + bullet points. Right: the form. Mirrors hero split pattern. Mobile stacks text above form. | ✓ |
| Centered card | Form centered in single elevated card with heading above. Clean and focused. | |
| Full-width form section | Form fields span full section width with heading above. Simple, no card wrapper. | |

**User's choice:** Split layout
**Notes:** None

### Follow-up: Card wrapper

| Option | Description | Selected |
|--------|-------------|----------|
| Card wrapper | Form inside a Card with subtle shadow — frames input area, consistent with feature cards | ✓ |
| No card, flat on section | Form fields directly on section background — more minimal | |

**User's choice:** Card wrapper

### Follow-up: Background

| Option | Description | Selected |
|--------|-------------|----------|
| Secondary (cream-dark) | Slightly darker warm background, distinguishes signup section, follows alternating pattern | ✓ |
| Primary (cream) | Same light cream as default sections | |

**User's choice:** Secondary (cream-dark)

---

## Platform Selector Style

| Option | Description | Selected |
|--------|-------------|----------|
| Pill toggle buttons | Three horizontal pill buttons, terracotta fill on selected, outlined for unselected. Modern and tactile. | ✓ |
| Radio buttons | Classic vertical radio group. Familiar, accessible by default. | |
| Dropdown select | Single dropdown menu. Compact but hides options behind a click. | |

**User's choice:** Pill toggle buttons
**Notes:** None

---

## Success Experience

| Option | Description | Selected |
|--------|-------------|----------|
| Inline replacement | Form fades out, replaced in-place by success message with checkmark, "You're in!" heading, and CTA to try web app. | ✓ |
| Toast banner above form | Green success banner above form, form resets to empty. User can submit again. | |
| Redirect to thank-you | Navigate to /thank-you page. Traditional but breaks single-page flow. | |

**User's choice:** Inline replacement
**Notes:** None

---

## Spam Protection

| Option | Description | Selected |
|--------|-------------|----------|
| Honeypot only | Hidden botcheck field, Web3Forms rejects if filled. Zero friction for real users. | ✓ |
| Honeypot + rate limit | Honeypot plus client-side rate limiting (30s cooldown). Extra protection but more complexity. | |
| reCAPTCHA / hCaptcha | Third-party CAPTCHA widget. Strongest but adds friction and privacy concerns. | |

**User's choice:** Honeypot only
**Notes:** None

---

## Claude's Discretion

- Exact fade/transition animation for form-to-success-state swap
- Error message styling and positioning details
- Loading spinner/state for submit button
- Motivational bullet points text

## Deferred Ideas

None — discussion stayed within phase scope
