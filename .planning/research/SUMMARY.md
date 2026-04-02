# Project Research Summary

**Project:** TermPulse Promotional Landing Page
**Domain:** Pre-launch app promotional landing page (student productivity / mobile app tester signup)
**Researched:** 2026-04-03
**Confidence:** HIGH

## Executive Summary

TermPulse needs a single-page promotional site with one goal: collect tester signups from students. Research confirms this is a well-understood domain with established patterns. The recommended approach is Next.js 15 with App Router (static export), Tailwind CSS v4, Motion 12.x for scroll animations, and Web3Forms for form submission — a zero-server-cost stack that delivers excellent Core Web Vitals out of the box. The page structure follows a proven app landing page template: hero, feature highlights, how-it-works, app screenshots, signup form, footer. Every structural decision should serve the single conversion goal.

The biggest differentiation opportunity is TermPulse's actual core concept: the estimation feedback loop. Research consistently shows that generic productivity messaging fails ("Plan your time better" is indistinguishable from 50 other apps). The hero must communicate the estimation insight specifically — that students systematically underestimate task duration and TermPulse measures and corrects this. This messaging must be written before building begins, not after. TermPulse also has a genuine advantage competitors cannot match at pre-launch: a live working web app at term-pulse.web.app. This is the strongest possible trust signal and must be prominently featured.

The primary risks are operational rather than technical. Unoptimized screenshots will destroy mobile page speed before the first visitor scrolls past the hero. An overloaded signup form will suppress conversions despite strong messaging. And desktop-first development will produce a broken mobile experience despite the fact that students predominantly browse on phones. All three risks are avoidable by establishing correct defaults in the foundation phase: next/image with proper sizing from day one, a two-field form maximum, and Tailwind mobile-first class patterns throughout.

## Key Findings

### Recommended Stack

The stack is fully defined with high confidence. Next.js 15 (App Router, static export), TypeScript 5.x, and Tailwind CSS v4 are the foundation — all ships via `create-next-app` with zero additional configuration for Tailwind (v4 uses CSS-native `@theme` directives, no `tailwind.config.ts` needed). Motion 12.x (imported as `motion/react`) handles scroll animations. Form validation uses react-hook-form 7.x + Zod 4.x + `@hookform/resolvers`. Form submission goes to Web3Forms (250 free submissions/month, no backend code needed). No state management library is needed — a landing page has no complex client state.

**Core technologies:**
- **Next.js 15 + TypeScript:** Framework and type safety — App Router with static export gives pre-rendered HTML, zero server cost, and Vercel-native deployment
- **Tailwind CSS v4:** Styling — 5x faster builds than v3, CSS-native config, mobile-first responsive utilities
- **Motion 12.x:** Animation — declarative scroll-triggered reveals via `whileInView`, import from `motion/react`
- **react-hook-form + Zod 4.x:** Form state and validation — lightweight, uncontrolled inputs, TypeScript-first schema validation
- **Web3Forms:** Form backend — 250 submissions/month free, no server code, POST-to-email delivery
- **next/image + next/font:** Asset optimization — built-in WebP conversion, responsive srcsets, zero-FOUT font loading
- **lucide-react:** Icons — tree-shakeable, only bundles what you import

**Critical version notes:**
- Tailwind v4 has no `tailwind.config.ts` — configuration is in CSS via `@theme`. v3 tutorials do not apply.
- Motion is now imported from `motion/react`, not `framer-motion` (though the old package still works).
- Zod 4.x is 6.5x faster and 57% smaller than v3; migration guide should be checked if any v3 tutorial patterns are followed.

### Expected Features

Research confirms the MVP feature set for a pre-launch app landing page. Conversion data strongly supports minimalism: form length reduction is the single highest-impact conversion lever (120% lift), and hero clarity alone accounts for 27-104% conversion improvement. Every feature outside the MVP list adds scope with diminishing returns.

**Must have (table stakes):**
- Hero section with specific value proposition and single CTA — first 5 seconds determine bounce; "estimation feedback loop" not "time management"
- App screenshots on device mockups (3-5 screens) — visitors need to see the product before trusting it
- Feature highlights (3-4 cards) — estimation feedback, weekly planner, time tracking, insights; benefit-framed not spec-sheet
- "How it works" section (3-4 steps) — the estimation loop is non-obvious and needs a concrete walkthrough
- Tester signup form: email + platform preference only — 2 fields maximum; qualify testers in follow-up email
- Form backend (Web3Forms) — blocking dependency for the form
- Navigation header (sticky, anchor links, single CTA) — orientation and conversion
- Footer (privacy, contact, link to live web app) — page feels unfinished without it
- Responsive mobile layout — 83% of traffic is mobile; students browse on phones
- Basic accessibility (WCAG AA) — legally required April 2026; color contrast, alt text, keyboard nav

**Should have (competitive differentiators, add post-launch):**
- Scroll-triggered animations via Motion — 30% click-through lift from purposeful micro-interactions; add after layout is stable
- FAQ section (4-6 items) — addresses objections before signup; "Is it free? What platforms? When?"
- Social proof / credibility signals — app maturity stats, live demo link, beta tester quotes when available
- "Try it now" secondary CTA linking to term-pulse.web.app — strongest pre-launch trust signal
- Dark mode toggle — signals quality; straightforward with Tailwind CSS custom properties

**Defer (v2+):**
- Demo video / animated walkthrough — requires video production, add when app UI is stable
- Interactive estimation quiz — high complexity, high reward; add if signup rates plateau
- Analytics / A/B testing — add after baseline traffic exists
- Blog / content pages — only if SEO-driven traffic becomes a goal

**Anti-features to avoid explicitly:**
- Countdown timer — missed deadlines destroy credibility; use "sign up to be first" instead
- Multi-step signup form — each additional field reduces completion; collect details in follow-up survey
- App Store / Play Store buttons — TermPulse is not in stores yet; dead buttons destroy trust
- Auto-rotating screenshot carousel — 1-2% interaction rate; use static grid or user-controlled swipe
- Heavy parallax / 3D animations — performance cost exceeds engagement benefit on student devices

### Architecture Approach

The architecture is a straightforward Next.js App Router single-page site. All sections render on a single route (`app/page.tsx`) composed of self-contained section components. The vast majority of components are Server Components (zero JS shipped); only `Navbar` (mobile menu toggle, scroll spy) and `SignupForm` (form state, validation) need `'use client'`. All copy and structured content lives in `lib/constants.ts` rather than hardcoded in JSX — this keeps components purely presentational and makes copy updates trivial. Form submission goes through a Server Action (`app/actions/signup.ts`) or directly to Web3Forms via fetch; static export mode requires the external service route.

**Major components:**
1. `app/layout.tsx` — root HTML shell, font loading via `next/font`, global metadata and OG tags (Server Component)
2. `components/layout/Navbar.tsx` — sticky header with anchor links and mobile hamburger menu (Client Component)
3. `components/sections/Hero.tsx` — headline, subheadline, primary CTA, hero screenshot (Server Component)
4. `components/sections/Features.tsx` — 3-4 feature cards mapped from `FEATURES` constant (Server Component)
5. `components/sections/HowItWorks.tsx` — numbered step flow for estimation loop (Server Component)
6. `components/sections/Screenshots.tsx` — app screenshot gallery; static grid (Server) or swipeable carousel (Client)
7. `components/sections/SignupForm.tsx` — email + platform form with react-hook-form + Zod validation (Client Component)
8. `components/sections/Footer.tsx` — links, contact, privacy, live app link (Server Component)
9. `components/layout/Container.tsx` — max-width wrapper with consistent padding (Server Component)
10. `lib/constants.ts` — all copywriting, feature data, step descriptions, nav items (build-time, no runtime cost)

**Build order (dependency chain):** Foundation (layout, Container, Button, globals.css) → Static sections (Hero, Features, HowItWorks, Footer from constants) → Interactive components (Navbar, Screenshots) → Form and integration (SignupForm, Server Action or Web3Forms wiring) → Polish (responsive QA, animation, image audit, metadata, Vercel config).

### Critical Pitfalls

1. **Unoptimized screenshots destroying page speed** — raw Flutter app screenshots are 1-3 MB each; a 6-screenshot page hits 20 MB and fails Core Web Vitals. Prevent by: always using `next/image` with explicit `width`/`height`, exporting screenshots as WebP at 80% quality (150-200 KB each), setting `priority={true}` on the hero image, and using the `sizes` attribute for responsive srcsets. Establish this as a technical constraint before any screenshot is added.

2. **Hero fails to communicate the estimation differentiator** — generic productivity messaging ("Plan your time better") is invisible. The hero must name the specific problem: students systematically underestimate task duration, TermPulse measures this and fixes it. Write copy first using the "5-second test" (can a stranger articulate the value prop in 5 seconds?), then build the hero component around it.

3. **Form asking too much and converting nobody** — every field beyond email and platform preference reduces completion. The form's only job is capturing intent; qualification belongs in a follow-up email. Maximum 2-3 visible fields. Add a honeypot field (not CAPTCHA) for spam protection. Include a one-line privacy statement.

4. **Scroll animation jank on student devices** — JavaScript scroll handlers on budget Android phones and older laptops cause visible jank. Use Framer Motion `whileInView` with `once: true` (animate on enter, not every scroll pass). Prefer CSS `@keyframes` triggered by Intersection Observer for simple fade-ins. Test with Chrome DevTools at 4x CPU throttle. Respect `prefers-reduced-motion`.

5. **Mobile experience as afterthought** — 83% of landing page traffic is mobile; students disproportionately browse on phones. Design Tailwind layouts mobile-first from the first component. CTA buttons must be 48px minimum height, full-width on mobile. Show one screenshot at a time on mobile (not a multi-column grid). Test the form on an actual phone (keyboard type, auto-capitalize, submit button visibility).

## Implications for Roadmap

Based on combined research, the architecture's build-order dependency chain maps cleanly to five roadmap phases:

### Phase 1: Foundation and Design System
**Rationale:** Every other component depends on the project scaffold, Tailwind theme, shared layout primitives, and content constants. Content copy must also be written before building sections to avoid rework. This is the phase where critical technical constraints are established (next/image configuration, mobile-first class patterns, Server Component boundaries).
**Delivers:** Scaffolded Next.js 15 project with terracotta Tailwind theme, `Container` and `Button` primitives, `lib/constants.ts` with all copy and feature data, `app/layout.tsx` with fonts and metadata, image optimization pipeline.
**Addresses:** Hero messaging (copy written here), image optimization setup (pitfall prevention), Tailwind v4 configuration (no `tailwind.config.ts`).
**Avoids:** Hardcoded copy pitfall, unoptimized image pitfall, desktop-first design trap.

### Phase 2: Static Content Sections
**Rationale:** Hero, Features, HowItWorks, and Footer are Server Components with no interactivity. They have no dependencies beyond Phase 1 and constitute the bulk of the page's content. Building them early enables content review before interactive complexity is added.
**Delivers:** Fully rendered static sections — Hero with headline/CTA/screenshot, Features grid with 3-4 cards, HowItWorks step flow, Footer with all links.
**Uses:** `lib/constants.ts` content, `next/image` for hero screenshot, Tailwind responsive utilities throughout.
**Implements:** Content-as-data pattern (components map over constants, no hardcoded JSX text), Server Components by default.
**Avoids:** Inline content anti-pattern, weak hero messaging pitfall (copy was finalized in Phase 1).

### Phase 3: Interactive Components
**Rationale:** Navbar (mobile menu, scroll spy) and Screenshots section (swipeable mobile carousel) need `'use client'` and browser APIs. They depend on Phase 1 primitives but are independent of the form. Building them before the form lets the page's full layout be reviewed before the most complex component is added.
**Delivers:** Sticky responsive Navbar with hamburger menu and active-section scroll spy, Screenshots section with static grid (desktop) and user-controlled swipeable carousel (mobile).
**Uses:** Intersection Observer for scroll spy, Motion 12.x for mobile carousel transitions if needed.
**Implements:** Client islands pattern — minimal `'use client'` surface area.
**Avoids:** Auto-rotating carousel anti-pattern (user-controlled only), making everything a Client Component anti-pattern.

### Phase 4: Form and Integration
**Rationale:** The form is the most complex component (validation schema, error states, submission, success feedback) and benefits from being designed against a fully visible page layout. The form backend (Web3Forms) must be configured before testing. This phase also covers spam protection and GDPR consent.
**Delivers:** Working SignupForm with email + platform preference fields, Zod validation schema, Web3Forms integration, in-page success/error states, honeypot spam protection, consent checkbox, privacy statement.
**Uses:** react-hook-form 7.x, Zod 4.x, `@hookform/resolvers`, Web3Forms API.
**Implements:** Client Component with server-or-external-service data flow, progressive enhancement.
**Avoids:** Overloaded form pitfall (2 fields maximum enforced here), Formspree domain restriction equivalent in Web3Forms, GDPR compliance built in from the start.

### Phase 5: Polish, SEO, and Launch
**Rationale:** Scroll animations, responsive fine-tuning, metadata, Open Graph, and performance audits are all polish that should be added to a stable, content-complete page. Doing this last prevents churn when section order or content changes.
**Delivers:** Motion scroll-triggered section reveals, comprehensive OG/Twitter metadata, TermPulse favicon and app icon, responsive QA across all breakpoints (320px-1440px), Lighthouse Performance >= 90 on mobile, 404 page, Vercel production deployment.
**Uses:** Motion 12.x `whileInView` with `once: true`, Next.js Metadata API, Vercel CLI/dashboard.
**Avoids:** Scroll animation jank pitfall (`once: true` + CSS-first approach), missing OG tags (students share via Discord/WhatsApp), heavy parallax anti-feature.

### Phase Ordering Rationale

- Foundation first because Tailwind theme, type utilities, and content constants are zero-dependency blockers for everything else. Writing copy in Phase 1 prevents the common trap of building hero markup around placeholder text that never gets optimized.
- Static sections second because they represent the majority of the page and have no interactivity complexity. Reviewing them early catches layout and content issues before interactive components are layered on.
- Interactive components third because they introduce `'use client'` boundaries and browser API dependencies. Isolating this complexity before the form makes it easier to reason about the client/server boundary.
- Form fourth because it has the most states to design (empty, validation error, submitting, success, network error) and benefits from being sized against the real page. It is also the phase with the most integration risk (external service, spam protection, GDPR).
- Polish last because animations and metadata on a layout that is still changing produce wasted work. Running the Lighthouse audit as a gate for launch ensures the image optimization and animation decisions from earlier phases actually achieved their goals.

### Research Flags

Phases likely needing `/gsd:research-phase` during planning:
- **Phase 4 (Form and Integration):** Web3Forms API specifics (AJAX mode, domain restriction, honeypot field name) should be verified against current docs. The static export / Server Action tradeoff needs a firm decision before building the form.
- **Phase 5 (Polish):** CSS Scroll-Driven Animations browser support table should be re-checked if targeting broad browser coverage beyond Chrome/Edge.

Phases with standard, well-documented patterns (skip research-phase):
- **Phase 1 (Foundation):** Next.js 15 + Tailwind v4 setup is documented in official docs with zero ambiguity.
- **Phase 2 (Static Sections):** Server Components, content-as-data, and section layouts are fully established patterns.
- **Phase 3 (Interactive Components):** Intersection Observer scroll spy and Tailwind responsive utilities are standard.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Official docs verified for all libraries. Version-specific caveats (Tailwind v4 no config file, Motion `motion/react` import, Zod v4 migration) are documented. |
| Features | HIGH | Multi-source research (competitor analysis, conversion data, pre-launch page best practices). Feature prioritization backed by quantified conversion impact data. |
| Architecture | HIGH | Aligns with Next.js official patterns. Build order derived from component dependency analysis. No speculative patterns. |
| Pitfalls | HIGH | Each pitfall sourced from real-world data (Core Web Vitals benchmarks, conversion statistics, device performance measurements). Recovery strategies are concrete. |

**Overall confidence:** HIGH

### Gaps to Address

- **Form backend decision (Web3Forms vs. Server Action):** Research recommends Web3Forms for simplicity but Server Actions for progressive enhancement. This decision has architectural implications (static export vs. hybrid mode) and should be locked before Phase 4 begins. Recommendation: use Web3Forms + static export for simplest deployment; switch to Server Action + Resend only if email customization or submission processing is needed.
- **Screenshots availability:** The architecture assumes real app screenshots exist and are ready for use. If they need to be captured and processed from the Flutter app, this is a pre-Phase-2 dependency that could block the timeline.
- **Terracotta palette accessibility:** PITFALLS.md flags that the terracotta palette must be checked against WCAG AA contrast requirements. The specific color values are not in scope of this research — verify during Phase 1 when the Tailwind theme is defined.
- **Web3Forms spam protection specifics:** The honeypot field name and domain restriction mechanism in Web3Forms (vs. the Formspree-specific `_gotcha` field and "Restrict to Domain" setting documented in pitfalls) should be verified in Web3Forms docs before Phase 4.

## Sources

### Primary (HIGH confidence)
- [Next.js Installation Docs](https://nextjs.org/docs/app/getting-started/installation) — project setup and App Router patterns
- [Next.js Official: Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) — directory layout
- [Tailwind CSS v4.0 Release](https://tailwindcss.com/blog/tailwindcss-v4) — v4 CSS-native config changes
- [Motion (formerly Framer Motion)](https://motion.dev/) — animation API and `motion/react` import
- [Zod v4 Release Notes](https://zod.dev/v4) — validation API and migration
- [react-hook-form](https://react-hook-form.com/) — form library patterns

### Secondary (MEDIUM confidence)
- [Web3Forms](https://web3forms.com/) — form submission service (free tier: 250 submissions/month)
- [Hostinger: 2026 Landing Page Statistics](https://www.hostinger.com/tutorials/landing-page-statistics) — mobile traffic percentages, conversion benchmarks
- [Lovable: Landing Page Best Practices 2026](https://lovable.dev/guides/landing-page-best-practices-convert) — conversion impact data
- [ABmatic: Role of Animation and Microinteractions](https://abmatic.ai/blog/role-of-animation-and-microinteractions-on-landing-page) — animation conversion lift
- [DebugBear: Next.js Image Optimization](https://www.debugbear.com/blog/nextjs-image-optimization) — Core Web Vitals guidance
- [Chrome Developers: Scroll-Driven Animations Performance](https://developer.chrome.com/blog/scroll-animation-performance-case-study) — compositor thread animation
- Competitor analysis: todoist.com, forestapp.cc, notion.com/product (fetched 2026-04-03)

### Tertiary (referenced, lower weight)
- [Apexure: Pre-Launch Landing Pages](https://www.apexure.com/blog/using-a-pre-launch-landing-page-to-market-your-upcoming-products) — pre-launch page patterns
- [Landy AI: Landing Page Accessibility WCAG Compliance 2026](https://www.landy-ai.com/blog/landing-page-accessibility) — WCAG AA requirements
- [Formspree: How to Prevent Spam](https://help.formspree.io/hc/en-us/articles/360017735154-How-to-prevent-spam) — honeypot and domain restriction patterns (applies conceptually to Web3Forms)

---
*Research completed: 2026-04-03*
*Ready for roadmap: yes*
