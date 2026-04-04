# Phase 4: Signup Form & Integration - Context

**Gathered:** 2026-04-04
**Status:** Ready for planning

<domain>
## Phase Boundary

Build a tester interest signup form with email validation, platform preference selection, optional interest text, Web3Forms backend integration, honeypot spam protection, and form accessibility (labels, error messaging for screen readers). Visitor submits the form and the developer receives submissions via email.

</domain>

<decisions>
## Implementation Decisions

### Form Section Layout
- **D-01:** Split layout — left side has motivational text with heading ("Get Early Access") and bullet points (benefits of signing up), right side has the form. Mirrors the hero section's split pattern.
- **D-02:** Mobile responsive: stacks to motivational text above, form below on small screens
- **D-03:** Form wrapped in a Card component (elevated with subtle shadow) for visual framing — consistent with feature cards pattern
- **D-04:** Section uses secondary (cream-dark) background to distinguish from adjacent content and follow the alternating background pattern

### Platform Selector
- **D-05:** Platform preference presented as horizontal pill toggle buttons (iOS / Android / Web)
- **D-06:** Selected pill gets filled terracotta background, unselected pills are outlined
- **D-07:** Field is optional — visitor can submit without selecting a platform
- **D-08:** Platform options sourced from FORM_CONFIG.platformOptions in lib/constants.ts (already defined)

### Success Experience
- **D-09:** Inline replacement — form fades out and is replaced in-place by a success message
- **D-10:** Success state shows: checkmark icon, "You're in!" heading, brief confirmation text ("We'll be in touch"), and a secondary CTA to try the web app (term-pulse.web.app)
- **D-11:** No page navigation or redirect — stays on the same page in the same section

### Spam Protection
- **D-12:** Honeypot field only — hidden checkbox field invisible to humans, filled by bots
- **D-13:** Uses Web3Forms native botcheck field (hidden via CSS, Web3Forms rejects submissions where it's checked)
- **D-14:** No CAPTCHA, no rate limiting — zero friction for real users

### Form Validation & Accessibility
- **D-15:** react-hook-form + Zod for form state management and validation (per project stack decisions)
- **D-16:** Email field required with email format validation; inline error messages below fields
- **D-17:** All form inputs have associated labels and ARIA attributes for screen reader accessibility (FORM-02, A11Y-04)
- **D-18:** Submit button uses existing primary Button component with loading state during submission

### Claude's Discretion
- Exact fade/transition animation for form-to-success-state swap
- Error message styling and positioning details
- Loading spinner/state implementation for submit button
- Exact motivational bullet points text on the left side (can reference FORM_CONFIG.messages)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Vision, constraints, visual identity, tech decisions
- `.planning/REQUIREMENTS.md` — All v1 requirements with IDs (Phase 4: FORM-01, FORM-02, FORM-03, FORM-04, FORM-05, A11Y-04)
- `.planning/ROADMAP.md` — Phase details, success criteria, dependency chain

### Prior Phase Context
- `.planning/phases/01-foundation-design-system/01-CONTEXT.md` — Design system decisions (palette, typography, component primitives, constants structure)
- `.planning/phases/02-static-content-sections/02-CONTEXT.md` — Content section decisions (hero split layout pattern, Card usage, Section component)
- `.planning/phases/03-navigation-interactive-sections/03-CONTEXT.md` — Navigation and interactive component decisions

### Existing Code
- `src/components/Card.tsx` — Card component to wrap the form
- `src/components/Button.tsx` — Polymorphic button for submit CTA
- `src/components/Section.tsx` — Section wrapper with secondary background variant
- `src/lib/constants.ts` — FORM_CONFIG with field definitions, platform options, validation messages, and success/error message text
- `src/lib/types.ts` — FormFieldOption type already defined

### Stack Documentation
- [Web3Forms docs](https://docs.web3forms.com/) — API integration, botcheck honeypot field, response format
- [react-hook-form docs](https://react-hook-form.com/) — Form state management
- [Zod v4 docs](https://zod.dev/v4) — Schema validation

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/Card.tsx` — Card with compact/default padding, shadow, hover effect — use for form wrapper
- `src/components/Button.tsx` — Polymorphic button with primary/secondary/ghost variants and sm/md/lg sizes — use for submit button
- `src/components/Section.tsx` — Section wrapper with primary/secondary background and Container — use for form section
- `src/lib/constants.ts` — FORM_CONFIG already has platformOptions, field labels, placeholders, validation messages, success/error text
- `src/lib/types.ts` — FormFieldOption interface already defined
- `src/lib/utils.ts` — cn() utility for className merging

### Established Patterns
- Split layout pattern established in hero section (text left, visual right) — reuse for form section
- Alternating section backgrounds (cream/cream-dark) via Section `background` prop
- All page copy centralized in lib/constants.ts — form copy should follow this pattern
- Components accept optional className prop for Tailwind overrides
- Flat components/ directory structure (no subfolders)

### Integration Points
- `src/app/page.tsx` — SignupForm section needs to be added to the page composition
- NAV_ITEMS already includes `{ label: 'Get Early Access', href: '#signup' }` — section needs `id="signup"` anchor
- Footer already has a CTA linking to #signup — form section must exist at that anchor

</code_context>

<specifics>
## Specific Ideas

No specific requirements — open to standard approaches

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 04-signup-form-integration*
*Context gathered: 2026-04-04*
