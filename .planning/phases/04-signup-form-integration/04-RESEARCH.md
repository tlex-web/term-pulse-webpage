# Phase 4: Signup Form & Integration - Research

**Researched:** 2026-04-04
**Domain:** React forms, validation, serverless form submission (Web3Forms)
**Confidence:** HIGH

## Summary

Phase 4 adds a tester signup form with email validation, platform preference pills, optional interest text, Web3Forms backend integration, honeypot spam protection, and accessible error messaging. The stack is fully locked: react-hook-form + Zod v4 for form state and validation, Web3Forms free tier for serverless email delivery, and Motion for the success state transition animation.

The form libraries (react-hook-form, zod, @hookform/resolvers) are **not yet installed** -- the project currently has only the core Next.js + Tailwind + Lucide stack. Installation is the first task. The existing codebase provides strong foundations: Card, Button, and Section components are ready to reuse, FORM_CONFIG in constants.ts already defines labels, placeholders, and validation messages, and the FormFieldOption type exists in types.ts. The UI-SPEC (04-UI-SPEC.md) provides a pixel-level visual contract covering layout, colors, spacing, ARIA attributes, and interaction states.

**Primary recommendation:** Install form libraries, build the form as a single `"use client"` component (SignupSection) with a Zod schema for validation, POST to Web3Forms via fetch, and use AnimatePresence for the form-to-success transition. The Web3Forms access key must be stored as a `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` environment variable.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Split layout -- left side motivational text with heading ("Get Early Access") and bullet points, right side has the form. Mirrors hero section's split pattern.
- **D-02:** Mobile responsive: stacks to motivational text above, form below on small screens
- **D-03:** Form wrapped in a Card component (elevated with subtle shadow) for visual framing
- **D-04:** Section uses secondary (cream-dark) background to distinguish from adjacent content
- **D-05:** Platform preference presented as horizontal pill toggle buttons (iOS / Android / Web)
- **D-06:** Selected pill gets filled terracotta background, unselected pills are outlined
- **D-07:** Platform field is optional -- visitor can submit without selecting a platform
- **D-08:** Platform options sourced from FORM_CONFIG.platformOptions in lib/constants.ts
- **D-09:** Inline replacement -- form fades out and is replaced in-place by a success message
- **D-10:** Success state shows: checkmark icon, "You're in!" heading, brief confirmation text, and secondary CTA to try the web app
- **D-11:** No page navigation or redirect -- stays on same page in same section
- **D-12:** Honeypot field only -- hidden checkbox field invisible to humans, filled by bots
- **D-13:** Uses Web3Forms native botcheck field (hidden via CSS, Web3Forms rejects submissions where it's checked)
- **D-14:** No CAPTCHA, no rate limiting -- zero friction for real users
- **D-15:** react-hook-form + Zod for form state management and validation
- **D-16:** Email field required with email format validation; inline error messages below fields
- **D-17:** All form inputs have associated labels and ARIA attributes for screen reader accessibility
- **D-18:** Submit button uses existing primary Button component with loading state during submission

### Claude's Discretion
- Exact fade/transition animation for form-to-success-state swap
- Error message styling and positioning details
- Loading spinner/state implementation for submit button
- Exact motivational bullet points text on the left side (can reference FORM_CONFIG.messages)

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| FORM-01 | Visitor can submit interest form with email (required), platform preference (iOS/Android/Web), and optional "what interests you" text | react-hook-form manages all three fields; Zod schema validates email; Web3Forms receives submission |
| FORM-02 | Form validates email format and shows inline error messages for invalid input | Zod email validation + react-hook-form error state + aria-invalid/aria-describedby for screen readers |
| FORM-03 | Form submissions delivered to developer via Web3Forms | POST to https://api.web3forms.com/submit with access_key, JSON body, response check |
| FORM-04 | Visitor sees clear success confirmation after submitting | AnimatePresence fade transition from form to success state inside the same Card |
| FORM-05 | Form includes basic spam protection (honeypot field) | Web3Forms native `botcheck` hidden checkbox field -- Web3Forms rejects if checked |
| A11Y-04 | Form inputs have associated labels and clear error messaging for screen readers | htmlFor/id label association, aria-required, aria-invalid, aria-describedby, role="alert" on errors, role="group" on platform toggles |
</phase_requirements>

## Standard Stack

### Core (to install)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| react-hook-form | 7.72.1 | Form state management | Uncontrolled-input architecture, minimal re-renders, 40M+ weekly downloads. Already decided in CLAUDE.md. |
| zod | 4.3.6 | Schema validation | TypeScript-first, 6.5x faster than v3, pairs with react-hook-form via resolvers. Already decided in CLAUDE.md. |
| @hookform/resolvers | 5.2.2 | Zod-to-react-hook-form bridge | Glue library connecting Zod schemas to react-hook-form. Supports Zod v4. |

[VERIFIED: npm registry -- `npm view` confirmed versions 2026-04-04]

### Already Installed (reuse)
| Library | Version | Purpose |
|---------|---------|---------|
| next | 15.5.14 | Framework, SSG, image optimization |
| react | 19.1.0 | UI library |
| lucide-react | ^1.7.0 | Icons (CheckCircle, Loader2, Check, Lock) |
| tailwind-merge + clsx | installed | cn() utility for className merging |

### External Service
| Service | Tier | Purpose | Limit |
|---------|------|---------|-------|
| Web3Forms | Free | Serverless form endpoint | 250 submissions/month |

[CITED: https://web3forms.com/pricing]

**Installation:**
```bash
npm install react-hook-form zod @hookform/resolvers
```

**Important version note:** @hookform/resolvers v5.2.x supports Zod v4 but there have been reported TypeScript type issues with the `zod/v4` import path. Use the standard `import { z } from 'zod'` (Zod v4 is the default export in zod@4.x). The zodResolver import path is `@hookform/resolvers/zod`. [CITED: https://github.com/react-hook-form/resolvers/issues/813]

## Architecture Patterns

### Recommended Project Structure
```
src/
  components/
    SignupSection.tsx      # "use client" -- main form section component
  lib/
    constants.ts           # FORM_CONFIG (extend with new copy)
    types.ts               # FormData type, extend FormFieldOption
    utils.ts               # cn() utility (exists)
  app/
    page.tsx               # Add <SignupSection /> between FAQSection and FooterSection
```

### Pattern 1: Single "use client" Component
**What:** The entire signup section (motivational text + form + success state) lives in one client component.
**When to use:** When the component needs client-side form state, event handlers, and animation.
**Why:** react-hook-form requires client-side hooks (useForm). The split layout, form fields, and success state are all tightly coupled to form state. Splitting into server/client boundaries adds complexity with no benefit here.

### Pattern 2: Web3Forms Fetch Submission
**What:** POST form data as JSON to `https://api.web3forms.com/submit` with access_key in the body.
**Example:**
```typescript
// Source: https://docs.web3forms.com/getting-started/installation
const response = await fetch("https://api.web3forms.com/submit", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
    subject: "New TermPulse Tester Signup",
    from_name: "TermPulse Landing Page",
    email: data.email,
    platform: data.platform || "Not specified",
    interest: data.interest || "Not provided",
    botcheck: "", // empty = human (Web3Forms rejects if checked/truthy)
  }),
});
const result = await response.json();
if (result.success) {
  // show success state
} else {
  // show inline error
}
```
[CITED: https://docs.web3forms.com/getting-started/installation]

### Pattern 3: Zod Schema with react-hook-form
**What:** Define a Zod schema, infer the TypeScript type, pass to useForm via zodResolver.
**Example:**
```typescript
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FORM_CONFIG } from "@/lib/constants";

const signupSchema = z.object({
  email: z
    .string()
    .min(1, FORM_CONFIG.messages.emailRequired)
    .email(FORM_CONFIG.messages.emailInvalid),
  platform: z.string().optional(),
  interest: z.string().optional(),
});

type SignupFormData = z.infer<typeof signupSchema>;

// In component:
const {
  register,
  handleSubmit,
  formState: { errors, isSubmitting },
  setValue,
  reset,
} = useForm<SignupFormData>({
  resolver: zodResolver(signupSchema),
  mode: "onTouched", // validates on blur, re-validates on change
});
```
[VERIFIED: react-hook-form docs pattern + Zod v4 API]

### Pattern 4: Platform Pill Toggle with react-hook-form
**What:** Custom toggle group using buttons, not native inputs, integrated with react-hook-form via setValue/watch.
**Example:**
```typescript
// register platform as a hidden field, control via setValue
const selectedPlatform = watch("platform");

<div role="group" aria-label="Preferred platform">
  {FORM_CONFIG.platformOptions.map((option) => (
    <button
      key={option.value}
      type="button"
      aria-pressed={selectedPlatform === option.value}
      onClick={() =>
        setValue("platform", selectedPlatform === option.value ? "" : option.value)
      }
      className={cn(
        "pill base styles",
        selectedPlatform === option.value ? "selected styles" : "unselected styles"
      )}
    >
      {option.label}
    </button>
  ))}
</div>
```

### Pattern 5: AnimatePresence for Form-to-Success Transition
**What:** Use Motion's AnimatePresence to crossfade between form and success state.
**Example:**
```typescript
import { AnimatePresence, motion } from "motion/react";

<AnimatePresence mode="wait">
  {isSuccess ? (
    <motion.div
      key="success"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      {/* success content */}
    </motion.div>
  ) : (
    <motion.div
      key="form"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* form content */}
    </motion.div>
  )}
</AnimatePresence>
```
[ASSUMED -- Motion AnimatePresence API based on training knowledge; pattern is standard but exact API should be verified at implementation time]

### Anti-Patterns to Avoid
- **Using `register` for the platform pills:** Platform pills are buttons, not inputs. Use `setValue`/`watch` instead of `register` for custom toggle controls.
- **Using `display: none` alone for honeypot:** Modern bots can detect this. Use the multi-technique approach from the UI-SPEC: `position: absolute; opacity: 0; height: 0; width: 0; overflow: hidden;` plus `tabindex="-1"` and `aria-hidden="true"`.
- **Storing Web3Forms key in code:** Use `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` environment variable. Note: this is a public key by design (it's in client-side form submissions), so the `NEXT_PUBLIC_` prefix is correct.
- **Using `mode: "onChange"` for validation:** Triggers validation on every keystroke, poor UX. Use `mode: "onTouched"` (validates on blur, re-validates on change after first blur).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Form state management | Custom useState per field | react-hook-form useForm | Handles dirty tracking, touched state, submission state, reset, validation timing |
| Email validation regex | Custom regex | Zod `z.string().email()` | Edge cases in email validation are numerous; Zod handles RFC-compliant validation |
| Form-to-service glue | Custom API route | Direct fetch to Web3Forms | No backend code needed, no database, no auth -- just POST JSON |
| Accessible error messaging | Manual aria attribute wiring | react-hook-form error objects + proper aria-describedby pattern | Consistent error ID generation, conditional rendering tied to form state |

**Key insight:** The entire form backend is zero-code. Web3Forms eliminates the need for API routes, databases, or email services. The only "backend" work is obtaining an access key from web3forms.com and storing it in `.env.local`.

## Common Pitfalls

### Pitfall 1: Zod v4 Import Path Confusion
**What goes wrong:** Importing from `zod/v4` instead of `zod` causes TypeScript type errors with @hookform/resolvers.
**Why it happens:** Zod v4 is a major version (4.x), not a sub-path of Zod v3. Some tutorials reference the v3-to-v4 migration path `zod/v4` which was a transitional import.
**How to avoid:** Use `import { z } from "zod"` -- since we're installing zod@4.3.6, the default export IS v4.
**Warning signs:** TypeScript errors about incompatible types in `zodResolver(schema)`.
[CITED: https://github.com/react-hook-form/resolvers/issues/813, https://github.com/colinhacks/zod/issues/4992]

### Pitfall 2: Web3Forms Access Key Missing in Production
**What goes wrong:** Form works in development with `.env.local` but fails in production because the Vercel environment variable isn't set.
**Why it happens:** `.env.local` is gitignored. The key must be separately configured in Vercel project settings.
**How to avoid:** Document the env var in `.env.example`. Add a runtime check: if `!process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` log a warning during build.
**Warning signs:** Form submissions silently fail with Web3Forms returning an error about missing access_key.

### Pitfall 3: Honeypot Field Visible to Keyboard Users
**What goes wrong:** Screen reader users or keyboard navigators tab into the honeypot field and get confused.
**Why it happens:** The field is visually hidden but still in the tab order.
**How to avoid:** Add `tabIndex={-1}` and `aria-hidden="true"` per the UI-SPEC. Use CSS hiding that removes from layout: `position: absolute; opacity: 0; height: 0; width: 0; overflow: hidden;`.
[CITED: https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection]

### Pitfall 4: Form Submission Double-Click
**What goes wrong:** User clicks submit twice, causing duplicate submissions.
**Why it happens:** No guard against re-submission while the fetch is in flight.
**How to avoid:** react-hook-form's `isSubmitting` state naturally handles this. Disable the button when `isSubmitting` is true. The `handleSubmit` wrapper won't fire the handler again while a previous call is pending.

### Pitfall 5: Platform Pill Not Clearing on Form Reset
**What goes wrong:** After successful submission, if the form is shown again (e.g., for a second signup attempt), the platform pill stays selected.
**Why it happens:** Custom setValue-controlled fields don't reset with `reset()` unless the default value is defined in `useForm({ defaultValues })`.
**How to avoid:** Define `defaultValues: { email: "", platform: "", interest: "" }` in useForm config. Call `reset()` on success.

## Code Examples

### Complete Zod Schema
```typescript
// Source: Zod v4 docs + FORM_CONFIG from constants.ts
import { z } from "zod";
import { FORM_CONFIG } from "@/lib/constants";

export const signupSchema = z.object({
  email: z
    .string()
    .min(1, FORM_CONFIG.messages.emailRequired)
    .email(FORM_CONFIG.messages.emailInvalid),
  platform: z.string().optional(),
  interest: z.string().optional(),
});

export type SignupFormData = z.infer<typeof signupSchema>;
```

### Web3Forms Submit Handler
```typescript
// Source: https://docs.web3forms.com/getting-started/installation
async function onSubmit(data: SignupFormData) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
      subject: "New TermPulse Tester Signup",
      from_name: "TermPulse Landing Page",
      email: data.email,
      platform: data.platform || "Not specified",
      interest: data.interest || "",
    }),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Submission failed");
  }

  // Transition to success state
  setIsSuccess(true);
}
```

### Accessible Error Message Pattern
```typescript
// Source: WAI-ARIA best practices for form validation
<div>
  <label htmlFor="email" className="...">
    Email address <span aria-hidden="true">*</span>
  </label>
  <input
    id="email"
    type="email"
    aria-required="true"
    aria-invalid={!!errors.email}
    aria-describedby={errors.email ? "email-error" : undefined}
    {...register("email")}
    className={cn("base styles", errors.email && "error border styles")}
  />
  {errors.email && (
    <p id="email-error" role="alert" className="text-sm text-destructive mt-1">
      {errors.email.message}
    </p>
  )}
</div>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Formik for React forms | react-hook-form | 2022+ | Formik in maintenance mode; RHF is community standard |
| Zod v3 with `z.string().email()` | Zod v4 -- same API, 6.5x faster | 2025 | Import from `zod` not `zod/v3`; v4 is default |
| framer-motion package | motion package, import from `motion/react` | 2024 | Package renamed; framer-motion still works but motion is canonical |
| @hookform/resolvers v3 | @hookform/resolvers v5.2.x | 2025 | Supports Zod v4 natively |
| Formspree free tier (50/mo) | Web3Forms free tier (250/mo) | ongoing | 5x more submissions on free plan |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Motion AnimatePresence `mode="wait"` with opacity transitions works for form/success crossfade | Architecture Patterns (Pattern 5) | LOW -- well-known pattern, fallback is CSS transitions |
| A2 | Web3Forms JSON response has `{ success: boolean, message?: string }` shape | Code Examples | MEDIUM -- if different shape, error handling logic needs adjustment. Verify at integration time. |

## Open Questions (RESOLVED)

1. **Web3Forms Access Key** — RESOLVED: Plan Task 1 creates `.env.example` documenting the `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` variable and `.env.local` with a placeholder. The `user_setup` frontmatter block provides the URL and variable name for the developer to configure before execution.
   - What we know: Developer must create a free account at web3forms.com and generate an access key
   - What's unclear: Has the developer already created the key? Is it stored anywhere?
   - Recommendation: Plan should include a task to create `.env.local` with the key and `.env.example` documenting the variable name. Execution will need the actual key value.

2. **Zod v4 + @hookform/resolvers Runtime Behavior** — RESOLVED: Use `import { z } from "zod"` (not `"zod/v4"`) per Pitfall 1. Task 1 acceptance criteria explicitly verifies this import path. Fallback is react-hook-form built-in `validate` option if runtime issues arise.
   - What we know: @hookform/resolvers v5.2.2 claims Zod v4 support, but GitHub issues report edge cases
   - What's unclear: Whether the specific schema pattern (string + email + optional) triggers any known bugs
   - Recommendation: Test the form locally immediately after wiring up the resolver. If issues arise, fallback is manual validation via react-hook-form's built-in `validate` option (no Zod).

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None installed |
| Config file | none -- see Wave 0 |
| Quick run command | N/A |
| Full suite command | N/A |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| FORM-01 | Form renders with email, platform, interest fields | manual (visual) | -- | N/A |
| FORM-02 | Email validation shows inline errors | manual (interaction) | -- | N/A |
| FORM-03 | Submission reaches Web3Forms API | manual (network) | -- | N/A |
| FORM-04 | Success confirmation displayed after submit | manual (interaction) | -- | N/A |
| FORM-05 | Honeypot field present and hidden | manual (DOM inspection) | -- | N/A |
| A11Y-04 | Labels, aria attributes, error announcements | manual (screen reader + DOM) | -- | N/A |

### Sampling Rate
No test framework installed. All validation is manual for this phase.

### Wave 0 Gaps
No test framework is installed. For a single-form landing page, the cost of setting up a test framework (Jest/Vitest + React Testing Library) outweighs the benefit for Phase 4 alone. Manual testing via `npm run dev` is appropriate. If the project adds testing infrastructure in Phase 5, these form behaviors should be retroactively tested.

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | N/A -- no auth on landing page |
| V3 Session Management | no | N/A -- no sessions |
| V4 Access Control | no | N/A -- no protected resources |
| V5 Input Validation | yes | Zod schema validation (email format, string types) |
| V6 Cryptography | no | N/A -- no secrets to encrypt client-side |

### Known Threat Patterns for This Stack

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Spam form submissions | Denial of Service | Honeypot field (Web3Forms botcheck) |
| XSS via form field injection | Tampering | Web3Forms sanitizes on their end; React escapes output by default |
| API key exposure in client bundle | Information Disclosure | NEXT_PUBLIC_ keys are public by design; Web3Forms keys are meant to be client-facing (domain-restricted in their dashboard) |
| Email harvesting from source | Information Disclosure | Access key is not sensitive (it's a form routing key, not an auth secret) |

## Sources

### Primary (HIGH confidence)
- npm registry -- verified react-hook-form@7.72.1, zod@4.3.6, @hookform/resolvers@5.2.2 [2026-04-04]
- Web3Forms installation docs (https://docs.web3forms.com/getting-started/installation) -- API endpoint, required fields, JSON submission
- Web3Forms honeypot docs (https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection) -- botcheck field implementation
- Existing codebase -- constants.ts FORM_CONFIG, Button/Card/Section components, page.tsx composition

### Secondary (MEDIUM confidence)
- GitHub issue react-hook-form/resolvers#813 -- Zod v4 type compatibility confirmed fixed in v5.2.x
- GitHub issue colinhacks/zod#4992 -- Zod v4 + resolvers runtime behavior reports

### Tertiary (LOW confidence)
- Web3Forms JSON response format `{ success, message }` -- inferred from docs examples, not formally documented as schema

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all libraries verified on npm, versions confirmed, CLAUDE.md locks choices
- Architecture: HIGH -- codebase patterns established in prior phases, Web3Forms API documented
- Pitfalls: MEDIUM -- Zod v4 + resolvers compatibility has reported edge cases; may need runtime verification

**Research date:** 2026-04-04
**Valid until:** 2026-05-04 (stable libraries, low churn)
