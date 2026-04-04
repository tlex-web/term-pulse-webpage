# Roadmap: TermPulse Webpage

## Overview

This roadmap delivers a promotional landing page for TermPulse that convinces university students the app solves their time estimation problem and converts that interest into tester signups. The build follows the natural dependency chain: design system and responsive foundation first, then static content sections that form the page's core, then interactive client components (navigation, screenshots, FAQ), then the signup form with backend integration, and finally polish (animations, accessibility audit, SEO, and Vercel deployment).

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Foundation & Design System** - Next.js project scaffold, terracotta Tailwind theme, shared primitives, content constants, responsive foundation
- [ ] **Phase 2: Static Content Sections** - Hero, features, how-it-works, footer, social proof, and secondary CTA
- [ ] **Phase 3: Navigation & Interactive Sections** - Sticky navbar with mobile menu, app screenshots on device mockups, and FAQ accordion
- [ ] **Phase 4: Signup Form & Integration** - Tester interest form with validation, Web3Forms backend, spam protection, and form accessibility
- [ ] **Phase 5: Polish, Accessibility & Launch** - Scroll animations, WCAG AA audit, SEO metadata, performance optimization, and Vercel deployment

## Phase Details

### Phase 1: Foundation & Design System
**Goal**: Establish the project scaffold, visual identity, and responsive design foundation so every subsequent component builds on consistent primitives
**Depends on**: Nothing (first phase)
**Requirements**: TECH-01, VIS-01, VIS-02, VIS-03, VIS-04
**Success Criteria** (what must be TRUE):
  1. Next.js app runs locally with App Router and TypeScript
  2. Page renders with the warm terracotta color palette matching TermPulse's Material 3 theme
  3. A shared Container component and Button component render consistently across mobile (320px) and desktop (1920px)
  4. All interactive elements meet 48x48px minimum touch targets on mobile
  5. A `lib/constants.ts` file contains all page copy, feature data, and navigation items (no hardcoded text in components)
**Plans:** 2 plans
Plans:
- [x] 01-01-PLAN.md — Scaffold Next.js 15, configure Tailwind v4 terracotta theme, Inter font, utilities, and TypeScript types
- [x] 01-02-PLAN.md — Content constants with all page copy, 5 component primitives (Container, Button, Section, Card, Badge), showcase page
**UI hint**: yes

### Phase 2: Static Content Sections
**Goal**: Visitors land on the page and immediately understand what TermPulse does, why it matters, and how to try it
**Depends on**: Phase 1
**Requirements**: HERO-01, HERO-02, HERO-03, FEAT-01, FEAT-02, HOW-01, HOW-02, FOOT-01, PROOF-01, CTA-01
**Success Criteria** (what must be TRUE):
  1. Visitor sees a compelling headline communicating the estimation insight and a primary CTA button within 5 seconds of landing
  2. Visitor sees a real app screenshot or device mockup in the hero section
  3. Visitor can scan 3-4 feature cards covering estimation feedback, weekly planner, and time tracking with icons and student-friendly descriptions
  4. Visitor can follow a step-by-step "How it works" section explaining the estimate-track-learn-improve loop with visual elements
  5. Footer displays contact info, privacy note, link to term-pulse.web.app, and social proof messaging (app maturity stats or "Built by a student, for students")
**Plans:** 1/3 plans executed
Plans:
- [x] 02-01-PLAN.md — Icon map utility, phone mockup components, and HeroSection with split layout
- [x] 02-02-PLAN.md — SocialProofBar, FeaturesSection with icon circles, and HowItWorksSection with step connectors
- [x] 02-03-PLAN.md — FooterSection with CTA, page.tsx rewrite replacing prototype with production sections
**UI hint**: yes

### Phase 3: Navigation & Interactive Sections
**Goal**: Visitors can orient themselves on the page, browse real app screenshots, and get answers to common questions
**Depends on**: Phase 2
**Requirements**: NAV-01, NAV-02, SHOT-01, SHOT-02, FAQ-01, FAQ-02
**Success Criteria** (what must be TRUE):
  1. Visitor can navigate to any section via a sticky header with logo, anchor links, and CTA button
  2. Navigation collapses to a functional hamburger menu on mobile screens
  3. Visitor sees 3-5 real app screenshots displayed on device mockups showcasing planner, time tracking, and estimation insights
  4. Visitor can expand and collapse 4-6 FAQ items answering common questions (Is it free? What platforms? When can I try it? Is my data private?)
**Plans:** 1/2 plans executed
Plans:
- [x] 03-01-PLAN.md — Shared foundation updates (constants, icons, component variants, CSS) and sticky Navbar with MobileMenu
- [x] 03-02-PLAN.md — ScreenshotSection carousel, FAQSection accordion, and page.tsx wiring with visual checkpoint
**UI hint**: yes

### Phase 4: Signup Form & Integration
**Goal**: Interested visitors can sign up as testers and the developer receives their submissions
**Depends on**: Phase 3
**Requirements**: FORM-01, FORM-02, FORM-03, FORM-04, FORM-05, A11Y-04
**Success Criteria** (what must be TRUE):
  1. Visitor can submit an interest form with email (required), platform preference (iOS/Android/Web), and optional "what interests you" text
  2. Form shows inline validation errors for invalid email and required fields, accessible to screen readers
  3. Developer receives form submissions via Web3Forms (or equivalent lightweight service)
  4. Visitor sees a clear success confirmation message after submitting
  5. Spam submissions are blocked by a honeypot field without affecting real users
**Plans:** 1 plan
Plans:
- [x] 04-01-PLAN.md — Install form libraries (react-hook-form + Zod), build SignupSection with split layout, validation, Web3Forms integration, honeypot spam protection, and animated success state
**UI hint**: yes

### Phase 5: Polish, Accessibility & Launch
**Goal**: The page is fast, accessible, discoverable via social sharing, and live on Vercel
**Depends on**: Phase 4
**Requirements**: ANIM-01, ANIM-02, A11Y-01, A11Y-02, A11Y-03, TECH-02, TECH-03, TECH-04, TECH-05
**Success Criteria** (what must be TRUE):
  1. Content sections animate in on scroll with subtle reveal effects that do not cause jank on mobile or budget hardware
  2. All text meets WCAG AA contrast (4.5:1), all images have alt text, and the page is fully keyboard-navigable with visible focus indicators
  3. Page uses static generation (SSG) and achieves Lighthouse performance score 90+ on mobile
  4. Page is deployed on Vercel with automatic deploys from the repository
  5. Page has proper meta tags (title, description, Open Graph) for social sharing on Discord, WhatsApp, etc.
**Plans:** 4 plans
Plans:
- [ ] 05-01-PLAN.md — WCAG AA contrast fixes, focus ring remediation, descriptive screenshot alt text
- [ ] 05-02-PLAN.md — AnimateOnScroll wrapper, scroll-reveal animations, staggered children for sections
- [ ] 05-03-PLAN.md — SEO metadata (Open Graph, Twitter cards), OG image generation, JSON-LD structured data, SSG verification
- [ ] 05-04-PLAN.md — Vercel deployment, environment variable config, Lighthouse and final verification checkpoint
**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Design System | 2/2 | Complete | - |
| 2. Static Content Sections | 3/3 | Complete |  |
| 3. Navigation & Interactive Sections | 1/2 | In Progress|  |
| 4. Signup Form & Integration | 0/1 | Not started | - |
| 5. Polish, Accessibility & Launch | 0/4 | Not started | - |
