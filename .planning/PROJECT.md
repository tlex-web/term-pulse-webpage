# TermPulse Webpage

## What This Is

A promotional landing page for TermPulse — a weekly planner app that teaches university students to estimate time accurately. The webpage presents the app to a broad student audience, showcases its key features, explains the estimation feedback loop, and collects interest from potential testers via a feedback form. Built with React/Next.js, hosted on Vercel.

## Core Value

Convince visiting students that TermPulse solves a real problem they have — bad time estimation — and get them interested enough to sign up as testers.

## Requirements

### Validated

- [x] Warm, personal visual design using TermPulse's terracotta palette — Validated in Phase 1: Foundation & Design System
- [x] Responsive design (mobile + desktop) — Validated in Phase 1: Foundation & Design System
- [x] Hero section with compelling tagline and call-to-action — Validated in Phase 2: Static Content Sections
- [x] Feature showcase highlighting planner, time tracking, and estimation insights — Validated in Phase 2: Static Content Sections
- [x] "How it works" section explaining the estimation feedback loop step-by-step — Validated in Phase 2: Static Content Sections
- [x] Interest/tester signup form collecting email, platform preference, and what interests them — Validated in Phase 4: Signup Form Integration

### Active
- [ ] App screenshots section with real screenshots from the app
- [ ] Self-improvement messaging angle ("Get better at planning, week by week")
- [ ] Deployed on Vercel

### Out of Scope

- Backend/database for the webpage itself — form submissions can use a simple service (e.g., Formspree, Firebase, or serverless function)
- User accounts or authentication on the webpage
- Blog or content management system
- Automatic Firebase App Distribution integration — tester invites handled manually from form submissions
- Pricing pages — TermPulse is free
- App Store listings — not yet on stores

## Context

### About TermPulse

TermPulse is a mature Flutter app (v1.8.0+6, 28K+ Dart LOC, 11 milestones shipped) built for university students. It closes the feedback loop between estimated and actual task duration, helping students learn to plan accurately over time.

**Key features to highlight on the webpage:**
- Weekly planner with drag-to-day scheduling and crunch week detection
- Time tracking with timer and manual entry
- Estimation insights showing per-task-type accuracy with bias messaging
- Bias-adjusted estimate hints based on historical accuracy
- Week-by-week accuracy trend charts
- Recurring tasks, deadline templates, work budgets
- iCal calendar upload for external event integration
- Day/week/month calendar views
- Dark mode, home screen widgets, quick-add flows
- Cross-platform: Android, iOS, Web (term-pulse.web.app)

**The core insight to communicate:** Most students underestimate how long tasks take. TermPulse tracks the gap between estimates and reality, then uses that data to coach you toward better planning — personalized, automatic, week over week.

### Target audience

University students broadly — anyone who struggles with time estimation for coursework. Not limited to UZH or informatics students. The messaging should resonate with any student juggling multiple courses, deadlines, and study tasks.

### Visual identity

- Warm, personal, student-friendly tone
- Terracotta seed color from the app's Material 3 palette
- Approachable and encouraging, not corporate
- Clean layout with generous white space

### Tech decisions

- **Framework:** React with Next.js (App Router)
- **Styling:** TBD (Tailwind CSS likely fit for rapid, responsive design)
- **Hosting:** Vercel (free tier, automatic deploys from GitHub)
- **Form handling:** TBD — simple service for collecting interest form submissions
- **Screenshots:** Real app screenshots provided by the developer

### Live app

The web version of TermPulse is live at [term-pulse.web.app](https://term-pulse.web.app) — can be linked from the webpage for visitors to try.

## Constraints

- **Budget**: Free hosting tier (Vercel free plan)
- **Screenshots**: Real app screenshots will be provided — design must accommodate them
- **No backend complexity**: Form submissions should use a lightweight solution, not a full backend
- **Performance**: Page should load fast — static/SSG where possible with Next.js

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| React/Next.js over static HTML | User preference; enables component reuse and easy future interactivity | — Pending |
| Vercel hosting | Free tier, native Next.js support, automatic deploys | — Pending |
| Interest form over auto-invite | Lets developer review and manually curate tester group | — Pending |
| Self-improvement messaging angle | Resonates better with students than fear/pain-based messaging | — Pending |
| Terracotta warm palette | Matches the app's Material 3 theme for brand consistency | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-04 after Phase 2 completion*
