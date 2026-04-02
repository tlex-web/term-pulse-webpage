# Feature Research

**Domain:** Pre-launch app promotional landing page (student productivity / mobile app showcase with tester signup)
**Researched:** 2026-04-03
**Confidence:** HIGH

## Feature Landscape

### Table Stakes (Users Expect These)

Features users assume exist. Missing these = the page feels broken, untrustworthy, or forgettable.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Hero section with clear headline + CTA** | First 5 seconds decide if visitors stay or bounce. Headline clarity alone lifts conversion 27-104%. | LOW | Single tagline + subheadline + one CTA button ("Join the beta" or similar). Must communicate the core value prop instantly: "TermPulse helps you learn to estimate time accurately." |
| **App screenshot showcase** | Visitors need to see what the app looks like before they trust it enough to sign up. Every major productivity app (Todoist, Forest, Notion) leads with product visuals. | LOW | Use real screenshots on device mockups. 3-5 key screens showing planner, time tracking, and estimation insights. Static images are fine for v1. |
| **Feature highlights section** | Visitors need to understand what the app does. "How it works" is the second most-read section after the hero on app landing pages. | MEDIUM | 3-4 feature cards with icons/illustrations. Focus on the estimation feedback loop, weekly planner, and time tracking. Avoid listing every feature -- pick the ones that differentiate. |
| **Tester signup form** | This is the entire conversion goal. Without it the page has no purpose. Form length reduction delivers the highest conversion lift (120%). | LOW | Email + platform preference (iOS/Android/Web) + optional "what interests you" field. Keep it short -- 2-3 fields max. Use a lightweight backend (Formspree, or a Next.js API route to a simple store). |
| **Responsive mobile layout** | 83% of web traffic is mobile. A page that breaks on mobile loses the majority of visitors. Students especially browse on phones. | MEDIUM | Mobile-first design. Single-column layout on small screens. Full-width CTA buttons on mobile (min 48x48px touch targets with 8dp spacing). |
| **Fast page load (under 3 seconds)** | 53% of mobile users abandon sites taking longer than 3 seconds. Page speed improvements of 0.1s increase conversions 8-10%. | LOW | Next.js static generation (SSG) handles this naturally. Optimize images (next/image), minimize JS bundle. Vercel CDN helps. |
| **Navigation header** | Visitors expect a way to orient themselves. Even single-page sites need a sticky nav with section anchors. | LOW | Simple sticky header: logo/name + section anchor links + CTA button. No complex dropdown menus needed. |
| **Footer with essentials** | Missing footer feels unfinished. Visitors look here for contact info and legal links. | LOW | Links to privacy policy, contact/email, social links if any, link to the live web app (term-pulse.web.app). |
| **"How it works" explanation** | The estimation feedback loop is TermPulse's core concept and not immediately obvious. Visitors need a step-by-step walkthrough (Forest does this well with their 3-step visual). | MEDIUM | 3-4 step visual flow: Estimate task duration -> Track actual time -> See accuracy insights -> Get better estimates next week. This is the section that sells the concept. |
| **Basic accessibility** | WCAG 2.1 Level AA is now legally required for many public entities (April 2026 deadline). Good practice regardless. Students with disabilities should not be excluded. | LOW | Color contrast ratio 4.5:1 minimum, alt text on all images, keyboard-navigable, visible focus indicators. Bake this in from the start -- retrofitting is expensive. |

### Differentiators (Competitive Advantage)

Features that set this landing page apart. Not required, but make it more effective.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Interactive "estimation quiz" or hook** | Engage visitors before asking for signup. "How good are you at estimating time?" quiz creates personal investment, demonstrates the app's core problem, and naturally flows into the CTA. Pre-launch pages with interactive elements see higher engagement. | HIGH | A simple 3-question quiz where users estimate task durations, then see how far off they typically are. Reveals the problem TermPulse solves using the visitor's own data. HIGH complexity because it needs state management, UI for quiz flow, and result display. Defer unless time allows. |
| **Scroll-triggered animations / reveal effects** | Animated landing pages with purposeful micro-interactions improve click-through rates by up to 30%. Creates a polished, modern feel that signals quality. | MEDIUM | Use Framer Motion or CSS animations for section fade-ins, feature card reveals on scroll, and subtle parallax on screenshots. Stick to 2-4 well-placed animations -- more hurts performance and feels gimmicky. |
| **Social proof / credibility signals** | Todoist shows 374K reviews and 30M downloads. Forest shows press logos and 109K real trees planted. For a pre-launch app, credibility is harder but still possible. | LOW | Options: mention maturity ("v1.8, 28K lines of code, 11 milestones shipped"), show a quote from a real beta tester if available, or link to the live web app as proof it exists. Even "Built by a student, for students" adds authenticity. |
| **Live web app link / "Try it now" CTA** | TermPulse already has a live web version at term-pulse.web.app. Most pre-launch pages cannot offer this. Letting visitors try the actual app is the strongest possible proof. | LOW | A secondary CTA: "Try TermPulse now" linking to term-pulse.web.app. Place it alongside the signup CTA, not replacing it. The signup form remains the primary goal. |
| **Personalized messaging for student context** | Generic productivity messaging is everywhere. Speaking directly to student pain points (exam weeks, assignment deadlines, "crunch weeks") makes the page resonate. | LOW | Wording, not code. Use copy like "Ever pulled an all-nighter because you thought an essay would take 2 hours?" Frame features in student terms: "semester planner" not "project management." |
| **Short demo video or animated walkthrough** | Todoist and Notion both use video to show the product in action. Video is more engaging than static screenshots. | MEDIUM | 30-60 second screen recording showing: create a task with estimate, track time, see accuracy feedback. Can be a simple animated GIF or embedded video. Requires producing the video itself, which is the real effort. |
| **Dark mode toggle** | The app has dark mode. Showing it on the landing page signals attention to detail and appeals to students who browse at night. | LOW | CSS custom properties with a toggle. Straightforward in Next.js/Tailwind. Nice touch but not critical for conversion. |
| **FAQ section** | Addresses objections before they become reasons to leave. "Is it free?" "What platforms?" "When can I try it?" Pre-launch pages with FAQs build trust. | LOW | 4-6 collapsible Q&A items. Covers: pricing (free), platforms (iOS, Android, Web), timeline, data privacy. Simple accordion component. |

### Anti-Features (Commonly Requested, Often Problematic)

Features that seem good but create problems for this specific project.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| **Countdown timer / "launching in X days"** | Creates urgency and FOMO. Common on pre-launch pages. | Commits you to a public deadline. If you miss it, it destroys credibility. Student app launches are unpredictable. A stale countdown is worse than none. | Use "Sign up to be first to know" framing instead. Urgency without a hard date. |
| **Multi-page site with blog/CMS** | More content = better SEO, more to share. | Massively increases scope. This is a single landing page with one goal: collect signups. Blog content dilutes focus and requires ongoing maintenance. PROJECT.md explicitly puts this out of scope. | Single-page design. If SEO matters later, add a blog as a separate milestone. |
| **Chatbot / conversational lead capture** | 2026 trend. AI chatbots on landing pages for "personalized" engagement. | Overkill for a pre-launch student app. Adds complexity (API costs, conversation design, error handling) for minimal gain on a simple signup flow. Students just want to see the app and sign up. | A clean, short form outperforms a chatbot for simple signups. |
| **Complex multi-step signup form** | Collect detailed user profiles (year of study, university, course load, etc.) | Every additional field reduces conversion. Form length reduction delivers the highest conversion lift (120%). You can collect details later from actual testers. | Email + platform preference. That is it. Ask more in a follow-up survey after they sign up. |
| **Pricing page / comparison tables** | Standard on SaaS landing pages. | TermPulse is free. A pricing page for a free product creates confusion ("where's the catch?"). PROJECT.md explicitly excludes this. | State "Free" clearly in the hero or FAQ. One word, done. |
| **App Store / Play Store download buttons** | Standard on launched app pages (Forest, Todoist). | TermPulse is not on app stores yet. Fake or dead store buttons destroy trust instantly. | "Sign up to get early access" is the appropriate CTA for pre-launch. Link to the web app for visitors who want to try it now. |
| **Heavy parallax / 3D animations** | Looks impressive. Trending in 2026 landing page design. | Performance cost is real, especially on student laptops and phones. Overusing animation decreases engagement. 2-4 purposeful animations is the sweet spot. Heavy animation also increases development time significantly. | Subtle scroll reveals and micro-interactions (button hover effects, section fade-ins). Lightweight CSS or Framer Motion. |
| **User accounts / authentication on the webpage** | "Let signups create accounts." | The webpage is a landing page, not the app. Authentication adds auth flows, session management, security concerns -- all for no benefit. PROJECT.md explicitly excludes this. | Signup form submits to a simple service. Manual tester management. |
| **Social media feed embeds** | Show live Twitter/Instagram activity for social proof. | Third-party embeds are slow (hurt page speed), can break unpredictably, look empty if you do not have much social activity, and add tracking scripts. | Curate 2-3 static testimonial quotes. You control the content and performance. |

## Feature Dependencies

```
[Navigation Header]
    (no dependencies, standalone)

[Hero Section]
    |-- requires --> [Navigation Header] (hero sits below nav)
    |-- requires --> [App Screenshots] (hero often includes primary screenshot)

[Feature Highlights]
    |-- requires --> [App Screenshots] (feature cards reference visual elements)

["How It Works" Section]
    |-- requires --> [Feature Highlights] (visitors need context before process flow)

[Tester Signup Form]
    |-- requires --> [Form Backend Service] (Formspree, API route, etc.)
    (Note: form should appear AFTER value is established via hero + features + how-it-works)

[Scroll Animations]
    |-- enhances --> [Feature Highlights]
    |-- enhances --> ["How It Works" Section]
    |-- enhances --> [App Screenshots]

[FAQ Section]
    |-- enhances --> [Tester Signup Form] (addresses objections before signup)

[Social Proof]
    |-- enhances --> [Tester Signup Form] (builds trust before asking for info)

[Demo Video]
    |-- enhances --> [Feature Highlights] (replaces or supplements static feature cards)
    |-- requires --> [Video Production] (external dependency -- must be created)

[Interactive Estimation Quiz]
    |-- conflicts with --> [Simple Page Load Speed] (adds significant JS)
    |-- enhances --> [Tester Signup Form] (creates investment before signup)
```

### Dependency Notes

- **Tester Signup Form requires Form Backend Service:** The form needs somewhere to send data. This is a blocking dependency -- decide on Formspree vs. API route vs. Firebase before building the form.
- **Demo Video requires Video Production:** The video itself must be recorded and edited. This is external to web development and may delay the feature.
- **Scroll Animations enhance multiple sections:** These are polish, not blockers. Add them after core sections work.
- **Interactive Quiz conflicts with page speed goals:** A quiz adds significant JS bundle size and complexity. Only add if page speed budget allows.

## MVP Definition

### Launch With (v1)

Minimum viable landing page -- enough to start collecting tester signups.

- [ ] **Hero section** -- Headline, subheadline, primary CTA ("Sign up for early access"), app screenshot
- [ ] **Feature highlights** -- 3-4 cards covering estimation feedback loop, weekly planner, time tracking
- [ ] **"How it works" section** -- 3-4 step visual explanation of the estimation loop
- [ ] **App screenshots section** -- Device mockups with real screenshots
- [ ] **Tester signup form** -- Email + platform preference + submit
- [ ] **Form backend** -- Formspree or Next.js API route (lightweight, no database)
- [ ] **Navigation header** -- Logo + anchor links + CTA
- [ ] **Footer** -- Contact, privacy, link to live web app
- [ ] **Responsive design** -- Mobile-first, works on all screen sizes
- [ ] **Basic accessibility** -- Contrast, alt text, keyboard nav, focus indicators
- [ ] **Vercel deployment** -- SSG, fast loads, automatic deploys

### Add After Validation (v1.x)

Features to add once the core page is live and collecting signups.

- [ ] **Scroll-triggered animations** -- Add polish once layout is finalized and content is stable
- [ ] **FAQ section** -- Add after you see what questions real visitors ask (or anticipate the top 5)
- [ ] **Social proof** -- Add beta tester quotes once you have real testers, or add app maturity stats
- [ ] **"Try it now" link** -- Secondary CTA to term-pulse.web.app (may want to validate the web app experience first)
- [ ] **Dark mode toggle** -- Nice touch, add when core content is done

### Future Consideration (v2+)

Features to defer until the page proves its value.

- [ ] **Demo video / animated walkthrough** -- Requires video production; add when the app UI is stable
- [ ] **Interactive estimation quiz** -- High complexity, high reward; add if signup rates plateau
- [ ] **Analytics / A/B testing** -- Add after baseline traffic exists to optimize against
- [ ] **Blog / content pages** -- Only if SEO-driven traffic becomes a goal

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Hero section with CTA | HIGH | LOW | P1 |
| Feature highlights (3-4 cards) | HIGH | MEDIUM | P1 |
| "How it works" section | HIGH | MEDIUM | P1 |
| Tester signup form + backend | HIGH | LOW | P1 |
| App screenshots on mockups | HIGH | LOW | P1 |
| Responsive mobile layout | HIGH | MEDIUM | P1 |
| Navigation header | MEDIUM | LOW | P1 |
| Footer | LOW | LOW | P1 |
| Basic accessibility (WCAG AA) | MEDIUM | LOW | P1 |
| Fast page load / SSG | MEDIUM | LOW | P1 |
| FAQ section | MEDIUM | LOW | P2 |
| Social proof / credibility signals | MEDIUM | LOW | P2 |
| "Try it now" link to web app | MEDIUM | LOW | P2 |
| Scroll animations (Framer Motion) | LOW | MEDIUM | P2 |
| Dark mode toggle | LOW | LOW | P2 |
| Demo video / walkthrough | HIGH | HIGH | P3 |
| Interactive estimation quiz | HIGH | HIGH | P3 |
| Analytics integration | MEDIUM | LOW | P3 |

**Priority key:**
- P1: Must have for launch
- P2: Should have, add when possible
- P3: Nice to have, future consideration

## Competitor Feature Analysis

| Feature | Todoist | Forest | Notion | TermPulse Page |
|---------|---------|--------|--------|----------------|
| Hero with clear CTA | "Clarity, finally" + "Start for free" | App icon + store buttons | "One workspace. Zero busywork." + "Get Notion free" | Estimation-focused headline + "Sign up for early access" |
| Product screenshots | App interface shown in hero | Screenshots of tree-growing flow | Video background + bento feature cards | Real app screenshots on device mockups |
| Feature breakdown | 4 sections with descriptive text | 3-step "How it works" | Bento grid with feature cards | 3-4 feature cards + step-by-step how-it-works |
| Video / demo | Embedded video section | None | Video hero + feature videos | Defer to v2 (video production required) |
| Social proof | 374K reviews, 30M downloads, press logos | 109K real trees, testimonials, 30+ press logos | Company logos (OpenAI, Figma), customer quotes, 100M users | App maturity stats, beta tester quotes when available, link to live app |
| Signup/CTA type | "Start for free" (account creation) | App Store / Play Store buttons | "Get Notion free" (account creation) | Email signup for beta access (pre-launch appropriate) |
| Trust signals | SOC2 certification, 19-year history | Real tree planting stats, press coverage | Fortune 100 adoption, G2 rankings | Live web app as proof, development maturity |
| Template/use case gallery | Template tabs by category | Use case scenarios (office, library) | AI use case examples | Not needed for single-purpose app |
| Pricing | Pricing page linked | Free (in-app purchases) | "More productivity. Fewer tools" cost comparison | "Free" stated clearly -- no pricing page |

## Sources

- [Unbounce - 40 Best Landing Page Examples 2026](https://unbounce.com/landing-page-examples/best-landing-page-examples/)
- [Lovable - Landing Page Best Practices That Convert 2026](https://lovable.dev/guides/landing-page-best-practices-convert)
- [MobileApps.com - Best Practices for App Landing Pages](https://www.mobileapps.com/blog/app-landing-page)
- [Apexure - Pre-Launch Landing Pages](https://www.apexure.com/blog/using-a-pre-launch-landing-page-to-market-your-upcoming-products)
- [Prelaunch.com - Complete Guide to Pre-Launch Landing Pages](https://prelaunch.com/blog/pre-launch-landing-page)
- [ABmatic - Role of Animation and Microinteractions](https://abmatic.ai/blog/role-of-animation-and-microinteractions-on-landing-page)
- [Landy AI - Landing Page Accessibility WCAG Compliance 2026](https://www.landy-ai.com/blog/landing-page-accessibility)
- [DesignRush - 15 Best App Landing Page Examples 2026](https://www.designrush.com/best-designs/apps/trends/app-landing-pages)
- [KlientBoost - 17 App Landing Page Examples 2026](https://www.klientboost.com/landing-pages/app-landing-page/)
- Competitor analysis: todoist.com, forestapp.cc, notion.com/product (fetched 2026-04-03)

---
*Feature research for: TermPulse promotional landing page*
*Researched: 2026-04-03*
