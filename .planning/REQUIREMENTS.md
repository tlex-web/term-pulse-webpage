# Requirements: TermPulse Webpage

**Defined:** 2026-04-03
**Core Value:** Convince visiting students that TermPulse solves a real problem — bad time estimation — and get them interested enough to sign up as testers.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Hero & Navigation

- [x] **HERO-01**: Visitor sees a compelling headline and subheadline communicating the self-improvement angle within 5 seconds of landing
- [x] **HERO-02**: Visitor sees a primary CTA button ("Sign up for early access" or similar) prominently in the hero section
- [x] **HERO-03**: Visitor sees a real app screenshot or device mockup in the hero section
- [x] **NAV-01**: Visitor can navigate to any section via sticky navigation header with logo, anchor links, and CTA button
- [x] **NAV-02**: Navigation collapses to a mobile-friendly hamburger menu on small screens
- [x] **FOOT-01**: Footer displays contact info, privacy note, and link to the live web app (term-pulse.web.app)

### Content Sections

- [x] **FEAT-01**: Visitor sees 3-4 feature highlight cards covering the estimation feedback loop, weekly planner, and time tracking
- [x] **FEAT-02**: Each feature card has an icon or visual and a concise description using student-friendly language
- [x] **HOW-01**: Visitor sees a step-by-step "How it works" section explaining the estimation feedback loop (estimate -> track -> learn -> improve)
- [x] **HOW-02**: Each step has a visual element (icon, illustration, or mini screenshot) making the flow scannable
- [x] **SHOT-01**: Visitor sees real app screenshots displayed on device mockups (3-5 key screens)
- [x] **SHOT-02**: Screenshots showcase planner, time tracking, and estimation insights screens
- [x] **FAQ-01**: Visitor can expand/collapse 4-6 FAQ items answering common questions (Is it free? What platforms? When can I try it? Is my data private?)
- [x] **FAQ-02**: FAQ section is positioned after the feature/how-it-works content and before or near the signup form

### Tester Signup

- [ ] **FORM-01**: Visitor can submit an interest form with email address (required), platform preference (iOS/Android/Web), and optional "what interests you" text
- [ ] **FORM-02**: Form validates email format and shows inline error messages for invalid input
- [ ] **FORM-03**: Form submissions are delivered to the developer via a lightweight backend service (Web3Forms or similar)
- [ ] **FORM-04**: Visitor sees a clear success confirmation after submitting the form
- [ ] **FORM-05**: Form includes basic spam protection (honeypot field or similar)
- [x] **CTA-01**: Visitor sees a secondary "Try it now" CTA linking to term-pulse.web.app, positioned alongside or near the primary signup CTA

### Visual Design & Branding

- [x] **VIS-01**: Page uses the warm terracotta color palette from TermPulse's Material 3 theme
- [x] **VIS-02**: Typography and spacing create a warm, personal, student-friendly feel (not corporate)
- [x] **VIS-03**: Page is fully responsive with mobile-first design, working on screens from 320px to 1920px+
- [x] **VIS-04**: All interactive elements have minimum 48x48px touch targets on mobile
- [x] **PROOF-01**: Page includes social proof elements — app maturity stats (v1.8, 28K LOC, 11 milestones) and/or credibility messaging ("Built by a student, for students")

### Animation & Polish

- [ ] **ANIM-01**: Content sections animate in on scroll with subtle reveal effects (fade-in, slide-up)
- [ ] **ANIM-02**: Animations are performant and do not cause jank on mobile devices or budget hardware

### Accessibility

- [ ] **A11Y-01**: All text meets WCAG AA color contrast ratio (4.5:1 minimum)
- [ ] **A11Y-02**: All images have descriptive alt text
- [ ] **A11Y-03**: Page is fully keyboard-navigable with visible focus indicators
- [ ] **A11Y-04**: Form inputs have associated labels and clear error messaging for screen readers

### Technical & Deployment

- [x] **TECH-01**: Page is built with Next.js (App Router) and React
- [ ] **TECH-02**: Page uses static generation (SSG) for fast load times
- [ ] **TECH-03**: Page loads in under 3 seconds on mobile (Lighthouse performance score 90+)
- [ ] **TECH-04**: Page is deployed on Vercel with automatic deploys from the repository
- [ ] **TECH-05**: Page has proper meta tags (title, description, Open Graph) for social sharing

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Interactive Features

- **QUIZ-01**: Interactive "How good are you at estimating?" quiz that demonstrates the app's core problem
- **VIDEO-01**: Embedded demo video or animated walkthrough showing the app in action (30-60 seconds)

### Enhanced Polish

- **DARK-01**: Dark mode toggle matching the app's dark theme
- **ANALYTICS-01**: Analytics integration to track visitor behavior and conversion rates

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| User accounts / authentication on the webpage | Landing page only — auth lives in the app |
| Blog / CMS | Scope creep, requires ongoing maintenance |
| App Store / Play Store buttons | App not on stores yet — dead links destroy trust |
| Countdown timer / launch date | Commits to a public deadline — risk of stale countdown |
| Multi-step signup form | Each field reduces conversions — keep to 2-3 fields |
| Chatbot / conversational signup | Overkill for a pre-launch student app |
| Pricing page | TermPulse is free — state it clearly, no page needed |
| Automatic Firebase App Distribution integration | Manual tester management is sufficient |
| Heavy parallax / 3D animations | Performance cost on student devices, diminishing returns |
| Social media feed embeds | Slow, unpredictable, empty-looking without activity |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| TECH-01 | Phase 1 | Complete |
| VIS-01 | Phase 1 | Complete |
| VIS-02 | Phase 1 | Complete |
| VIS-03 | Phase 1 | Complete |
| VIS-04 | Phase 1 | Complete |
| HERO-01 | Phase 2 | Complete |
| HERO-02 | Phase 2 | Complete |
| HERO-03 | Phase 2 | Complete |
| FEAT-01 | Phase 2 | Complete |
| FEAT-02 | Phase 2 | Complete |
| HOW-01 | Phase 2 | Complete |
| HOW-02 | Phase 2 | Complete |
| FOOT-01 | Phase 2 | Complete |
| PROOF-01 | Phase 2 | Complete |
| CTA-01 | Phase 2 | Complete |
| NAV-01 | Phase 3 | Complete |
| NAV-02 | Phase 3 | Complete |
| SHOT-01 | Phase 3 | Complete |
| SHOT-02 | Phase 3 | Complete |
| FAQ-01 | Phase 3 | Complete |
| FAQ-02 | Phase 3 | Complete |
| FORM-01 | Phase 4 | Pending |
| FORM-02 | Phase 4 | Pending |
| FORM-03 | Phase 4 | Pending |
| FORM-04 | Phase 4 | Pending |
| FORM-05 | Phase 4 | Pending |
| A11Y-04 | Phase 4 | Pending |
| ANIM-01 | Phase 5 | Pending |
| ANIM-02 | Phase 5 | Pending |
| A11Y-01 | Phase 5 | Pending |
| A11Y-02 | Phase 5 | Pending |
| A11Y-03 | Phase 5 | Pending |
| TECH-02 | Phase 5 | Pending |
| TECH-03 | Phase 5 | Pending |
| TECH-04 | Phase 5 | Pending |
| TECH-05 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 36 total
- Mapped to phases: 36
- Unmapped: 0

---
*Requirements defined: 2026-04-03*
*Last updated: 2026-04-03 after roadmap creation*
