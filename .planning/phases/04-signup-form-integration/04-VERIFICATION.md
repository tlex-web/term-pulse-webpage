---
phase: 04-signup-form-integration
verified: 2026-04-04T00:00:00Z
status: human_needed
score: 4/5 must-haves verified (SC-3 requires human confirmation)
re_verification: false
human_verification:
  - test: "Configure NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local, run `npm run dev`, navigate to /#signup, fill in a valid email, optionally select a platform and enter interest text, then click 'Sign up for early access'"
    expected: "Form fades out and is replaced by the 'You're in!' success state with a CheckCircle icon, confirmation text, and 'Try TermPulse on the web' secondary CTA. Developer's email inbox receives a submission from Web3Forms."
    why_human: "Web3Forms delivery requires a real access key configured in the environment. The code POST call is wired and verified — actual email delivery to the developer cannot be confirmed without a live key and network request."
  - test: "Resize browser to 375px wide and scroll to the 'Get Early Access' section"
    expected: "Motivational text (heading, benefits, privacy note) stacks above the form card. Layout is single-column with no overflow."
    why_human: "Responsive layout is a visual behavior requiring browser inspection."
  - test: "Submit the form with an empty email field, then submit again with 'abc' (invalid email)"
    expected: "First: 'Email address is required.' appears below the email input. Second (after tabbing away from 'abc'): 'Please enter a valid email address.' appears. Both messages are announced by screen readers."
    why_human: "Inline validation UX and screen reader announcement require live interaction to verify."
  - test: "Tab through the entire form using only the keyboard"
    expected: "All interactive elements (email input, platform pill buttons, interest textarea, submit button) receive visible focus rings. Honeypot checkbox does NOT appear in tab order."
    why_human: "Keyboard navigation and focus ring visibility require browser interaction."
---

# Phase 4: Signup Form Integration Verification Report

**Phase Goal:** Interested visitors can sign up as testers and the developer receives their submissions
**Verified:** 2026-04-04
**Status:** human_needed
**Re-verification:** No — initial verification

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|---------|
| 1 | Visitor can fill in email, optionally select a platform pill, optionally type interest text, and submit the form | VERIFIED | `SignupSection.tsx` L144-224: email input with `register("email")`, platform pills with `setValue`/`watch`, interest textarea with `register("interest")`. All three fields rendered and registered with react-hook-form. |
| 2 | Invalid email shows inline error below the field on blur | VERIFIED | `SignupSection.tsx` L150-169: `aria-invalid`, `aria-describedby="email-error"` on input; `<p id="email-error" role="alert">` conditionally rendered with `errors.email.message`. `useForm` configured with `mode: "onTouched"` (validates on blur, re-validates on change). |
| 3 | Successful submission replaces the form with a success message inside the same card | VERIFIED | `SignupSection.tsx` L86-111: `AnimatePresence mode="wait"` wraps Card children; `isSuccess` state toggles between `key="form"` and `key="success"` motion divs. Success div contains `CheckCircle`, `successHeading`, `success` message, and secondary CTA Button. |
| 4 | Spam bots that check the hidden honeypot field are rejected by Web3Forms | VERIFIED | `SignupSection.tsx` L124-131: `<div className="absolute opacity-0 h-0 w-0 overflow-hidden">` wrapping `<input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" />`. CSS hiding is multi-technique (absolute + opacity-0 + h-0 + w-0 + overflow-hidden) per research pitfall 3. Excluded from tab order and screen readers. |
| 5 | Screen reader users can navigate the form with labels, error announcements, and aria attributes | VERIFIED | `SignupSection.tsx`: email input has `aria-required="true"`, `aria-invalid={!!errors.email}`, `aria-describedby` pointing to `id="email-error"` with `role="alert"`; platform group has `role="group" aria-label="Preferred platform"` with `aria-pressed` on each pill button; interest textarea has `htmlFor`/`id` label association. |

**Score: 5/5 truths verified programmatically** (SC-3 FORM-03 has additional human verification dependency — email delivery requires live key)

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `src/lib/schemas.ts` | Zod signup schema and inferred TypeScript type | VERIFIED | Exists, 13 lines. Exports `signupSchema` (z.object with email/platform/interest) and `SignupFormData` (z.infer). Imports from `"zod"` (not `"zod/v4"`) per research pitfall 1. |
| `src/components/SignupSection.tsx` | Complete signup form section with split layout, form, validation, submission, success state | VERIFIED | Exists, 264 lines (min_lines: 100 satisfied). `"use client"` directive on L1. Full implementation — not a stub. |
| `.env.example` | Documents NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY variable | VERIFIED | Exists, contains `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key_here` with instructional comment. |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| `SignupSection.tsx` | `https://api.web3forms.com/submit` | fetch POST in onSubmit handler | WIRED | L36-47: `fetch("https://api.web3forms.com/submit", { method: "POST", ... })`. Response parsed via `response.json()` and `result.success` checked. Error path sets `submitError`. |
| `SignupSection.tsx` | `src/lib/schemas.ts` | zodResolver import | WIRED | L5: `import { zodResolver } from "@hookform/resolvers/zod"`. L12: `import { signupSchema, type SignupFormData } from "@/lib/schemas"`. L26: `resolver: zodResolver(signupSchema)` — schema passed to useForm. |
| `src/app/page.tsx` | `src/components/SignupSection.tsx` | component import and render | WIRED | L8: `import { SignupSection } from '@/components/SignupSection'`. L22: `<SignupSection />` rendered between `<FAQSection />` (L21) and `<FooterSection />` (L23). |

### Data-Flow Trace (Level 4)

| Artifact | Data Variable | Source | Produces Real Data | Status |
|----------|---------------|--------|--------------------|--------|
| `SignupSection.tsx` | `isSuccess` | Set to `true` after `result.success` from Web3Forms API response | Yes — conditioned on real API success response | FLOWING |
| `SignupSection.tsx` | `submitError` | Set from `FORM_CONFIG.messages.submissionError` on API error or fetch catch | Yes — backed by constants, triggered by real failure | FLOWING |
| `SignupSection.tsx` | `errors.email` | react-hook-form `zodResolver(signupSchema)` running Zod validation | Yes — Zod validates against user input, not static | FLOWING |
| `SignupSection.tsx` | `selectedPlatform` | `watch("platform")` from react-hook-form | Yes — reflects user click via `setValue("platform", ...)` | FLOWING |
| `SignupSection.tsx` | Form field values | `register("email")`, `register("interest")`, `setValue("platform")` | Yes — all sourced from user input | FLOWING |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| TypeScript compilation passes | `npx tsc --noEmit` | No output (zero errors) | PASS |
| Next.js build completes | `npm run build` | Static page generated, 249 kB first load JS | PASS |
| SignupSection exports a named function | `grep "export function SignupSection" src/components/SignupSection.tsx` | Found at L15 | PASS |
| schemas.ts exports both required names | `grep "export const signupSchema\|export type SignupFormData" src/lib/schemas.ts` | Both found at L4 and L13 | PASS |
| SignupSection placed between FAQSection and FooterSection | Line order in page.tsx | L21 FAQSection, L22 SignupSection, L23 FooterSection | PASS |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|------------|-------------|--------|---------|
| FORM-01 | 04-01-PLAN.md | Visitor can submit form with email (required), platform preference, and optional interest text | SATISFIED | All three fields present and registered with react-hook-form. Email marked required via Zod schema `.min(1, ...)`. Platform and interest are optional. |
| FORM-02 | 04-01-PLAN.md | Form validates email format and shows inline error messages for invalid input | SATISFIED | Zod `z.string().email()` validates format. `mode: "onTouched"` triggers on blur. `aria-invalid`, `aria-describedby`, `role="alert"` on error element. |
| FORM-03 | 04-01-PLAN.md | Form submissions delivered to developer via Web3Forms | SATISFIED (code) / NEEDS HUMAN (delivery) | Fetch POST to `api.web3forms.com/submit` fully wired with `access_key`, form data, and response handling. Actual delivery to developer email requires live key — see human verification. |
| FORM-04 | 04-01-PLAN.md | Visitor sees clear success confirmation after submitting | SATISFIED | `AnimatePresence mode="wait"` crossfade from form to success state. Success shows CheckCircle icon, "You're in!" heading, confirmation text, and secondary CTA. |
| FORM-05 | 04-01-PLAN.md | Form includes basic spam protection (honeypot field) | SATISFIED | Web3Forms `botcheck` checkbox hidden via multi-technique CSS, excluded from tab order (`tabIndex={-1}`) and screen readers (`aria-hidden="true"`). |
| A11Y-04 | 04-01-PLAN.md | Form inputs have associated labels and clear error messaging for screen readers | SATISFIED | All inputs have `htmlFor`/`id` label association. Email: `aria-required`, `aria-invalid`, `aria-describedby` → `role="alert"` error. Platform group: `role="group"` + `aria-pressed`. Interest: `htmlFor="interest"`. |

**Orphaned requirements check:** REQUIREMENTS.md maps exactly FORM-01, FORM-02, FORM-03, FORM-04, FORM-05, A11Y-04 to Phase 4 — identical to the plan's `requirements` field. No orphaned requirements.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| None found | — | — | — | — |

Scanned `SignupSection.tsx`, `schemas.ts`, and `constants.ts` for TODO/FIXME/PLACEHOLDER, empty returns (`return null`, `return []`, `return {}`), and hardcoded empty props. No stubs detected. All `placeholder` occurrences are HTML input placeholder attributes and Tailwind CSS utility classes — not stub code.

### Human Verification Required

#### 1. Web3Forms End-to-End Delivery (FORM-03)

**Test:** Configure `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` (create a free account at web3forms.com), run `npm run dev`, navigate to `/#signup`, fill in a valid email address, optionally select a platform pill, optionally enter interest text, then click "Sign up for early access."

**Expected:** The form fades out and is replaced in-place by the success state showing "You're in!" with a green CheckCircle icon and a "Try TermPulse on the web" secondary CTA button. The developer's email inbox receives a Web3Forms notification with the submitted data.

**Why human:** Web3Forms email delivery requires a live access key. The fetch call, JSON body construction, and response parsing are all verified in code — the only unverifiable piece is actual email receipt, which requires a live service and a real access key.

#### 2. Responsive Layout Stacking (FORM-01, D-02)

**Test:** Open `http://localhost:3000`, navigate to the "Get Early Access" section, and resize the browser to approximately 375px wide (mobile viewport).

**Expected:** The two-column grid collapses to a single column. Motivational text (heading "Get Early Access", benefit bullets, privacy note) appears above the form card. No horizontal overflow or layout breaks.

**Why human:** CSS grid breakpoint behavior at `md:grid-cols-2` requires visual browser inspection.

#### 3. Form Validation UX (FORM-02, A11Y-04)

**Test:** (a) Click "Sign up for early access" without entering any email. (b) Type "abc" into the email field and press Tab to blur.

**Expected:** (a) "Email address is required." appears in red below the email input. (b) "Please enter a valid email address." replaces it. Both are announced immediately by screen readers via `role="alert"`.

**Why human:** Validation timing behavior (`mode: "onTouched"`) and screen reader announcements require live interaction and ideally a screen reader (VoiceOver/NVDA) to confirm.

#### 4. Keyboard Navigation and Focus Rings (A11Y-04)

**Test:** Tab through the form starting from the email input: email field → iOS pill → Android pill → Web pill → interest textarea → submit button.

**Expected:** Each interactive element receives a clearly visible focus ring as focus moves through it. The honeypot checkbox is skipped entirely (not in tab order). Tab order is logical and sequential.

**Why human:** Focus ring visibility and tab order require browser interaction to confirm.

### Gaps Summary

No code gaps found. All five roadmap Success Criteria are satisfied by the implementation:

1. SC-1 (form fields) — Fully implemented with email, platform pills, interest textarea.
2. SC-2 (validation + screen reader accessibility) — Zod validation, `mode: "onTouched"`, complete ARIA attribute set.
3. SC-3 (Web3Forms delivery) — Code is fully wired; operational delivery requires human confirmation with live key.
4. SC-4 (success confirmation) — `AnimatePresence` crossfade to success state with "You're in!" content.
5. SC-5 (honeypot spam protection) — Web3Forms `botcheck` field implemented per research spec.

The `human_needed` status reflects 4 items requiring live browser and/or service confirmation — not any code deficiency.

---

_Verified: 2026-04-04_
_Verifier: Claude (gsd-verifier)_
