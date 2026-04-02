# Pitfalls Research

**Domain:** Promotional landing page for a student productivity app (TermPulse)
**Researched:** 2026-04-03
**Confidence:** HIGH (well-documented domain with abundant real-world data)

## Critical Pitfalls

### Pitfall 1: Unoptimized App Screenshots Destroying Page Speed

**What goes wrong:**
App screenshots are the centerpiece of a product showcase page, but raw screenshots from a Flutter app are typically 1-3 MB each in PNG format. A page with 6-8 screenshots can easily weigh 10-20 MB, pushing Largest Contentful Paint (LCP) well past the 2.5-second threshold. On student networks (campus WiFi, mobile data), this means visitors abandon before seeing the product.

**Why it happens:**
Developers treat screenshots as "just images" and drop full-resolution PNGs into the page. The hero screenshot is often the LCP element, and if it is lazy-loaded (the Next.js Image component default), it delays the largest paint event even further. Missing width/height attributes cause Cumulative Layout Shift (CLS) as images pop in.

**How to avoid:**
- Use `next/image` with explicit `width` and `height` for every screenshot to prevent CLS.
- Set `priority={true}` on the hero/above-the-fold screenshot to disable lazy loading and add `fetchPriority="high"`.
- Export screenshots as WebP at 80% quality -- typically reduces 2 MB PNG to 150-200 KB with no visible loss at display size.
- Place screenshots inside device mockup frames (CSS-based or pre-composited) to add visual polish while constraining display dimensions.
- Use `sizes` attribute to serve appropriate sizes for mobile vs desktop viewports.

**Warning signs:**
- Lighthouse Performance score below 90.
- LCP exceeding 2.5 seconds in Lighthouse or PageSpeed Insights.
- CLS score above 0.1 (images shifting layout on load).
- Page weight exceeding 2 MB total in Network tab.

**Phase to address:**
Foundation/Setup phase -- establish image optimization pipeline before any screenshots are added. Enforce as a technical constraint from the start.

---

### Pitfall 2: Hero Section Fails to Communicate the Core Value Proposition

**What goes wrong:**
The hero says something generic like "Plan Your Time Better" or lists features instead of articulating the unique insight. Students scroll past because every productivity app claims to help with time management. The estimation feedback loop -- TermPulse's actual differentiator -- gets buried in a "How It Works" section nobody scrolls to.

**Why it happens:**
Developers build features-first rather than message-first. The hero becomes a dumping ground for taglines, sub-taglines, feature bullets, and multiple CTAs. Headline optimization alone can lift conversions 27-104%, yet it is often the last thing refined.

**How to avoid:**
- Lead with the core insight, not the product category. Example: "You underestimate every assignment. TermPulse proves it -- then fixes it." Not: "A weekly planner for students."
- One headline, one supporting sentence, one CTA. Nothing else above the fold except a single compelling screenshot.
- Test the "5-second rule": show the hero to someone for 5 seconds, then ask what the product does. If they say "a planner," the messaging failed. If they say "it helps you estimate time better," it worked.
- The self-improvement angle from PROJECT.md ("Get better at planning, week by week") is the right direction -- make it specific and evidence-based, not aspirational.

**Warning signs:**
- Hero section has more than one CTA button.
- Hero text exceeds 30 words.
- First-time viewers describe the product as "another planner/todo app."
- Bounce rate above 60% from landing page analytics.

**Phase to address:**
Content/Design phase -- nail the messaging before building components. Write copy first, then design around it.

---

### Pitfall 3: Interest Form Asks Too Much and Converts Nobody

**What goes wrong:**
The tester signup form asks for name, email, university, year, platform preference, how they heard about it, what features interest them, and a free-text "anything else." Students see 7+ fields and bounce. Each additional field reduces completion rates significantly -- form length reduction delivers the highest conversion lift at 120%.

**Why it happens:**
The developer wants maximum information to curate testers and understand the audience. This is a legitimate need, but the signup form is the wrong place to gather it. The form conflates "capture interest" with "qualify and survey."

**How to avoid:**
- Minimum viable form: email and platform preference (2 fields). That is all you need to send a tester invite.
- Move qualification questions to a follow-up email after signup. Students who filled out the form are already warm leads -- a follow-up survey with 3-4 questions will get higher quality responses than cramming everything into the initial form.
- Add a honeypot field (`_gotcha` for Formspree) hidden via CSS for spam protection, not a CAPTCHA that adds friction.
- Show a clear value exchange: "Get early access" not "Submit your information."
- Include a brief privacy note ("We only use your email to send tester invites. No spam.").

**Warning signs:**
- Form has more than 3 visible fields.
- Form completion rate below 30% (track with form service analytics).
- Form includes free-text fields (highest abandonment trigger).
- No privacy statement near the form.

**Phase to address:**
Form Implementation phase -- design the minimal form first, resist scope creep. Configure spam protection (honeypot + domain restriction) during the same phase.

---

### Pitfall 4: Scroll Animation Jank on Student Devices

**What goes wrong:**
Landing pages love scroll-triggered animations -- fade-ins, parallax effects, animated counters. When implemented with JavaScript scroll event listeners (e.g., Framer Motion's `useScroll`, Intersection Observer with heavy state updates), these animations jank badly on budget Android phones and older laptops that students commonly use. CPU usage spikes from 2% to 50%+ during scroll.

**Why it happens:**
Developers test on high-end MacBooks and recent iPhones. JavaScript scroll handlers run on the main thread and compete with React rendering. Framer Motion's spring animations are beautiful but computationally expensive when triggered on every scroll event.

**How to avoid:**
- Prefer CSS-only animations with `@keyframes` and Intersection Observer for triggering (add a CSS class, do not animate with JS).
- For scroll-linked effects, use CSS Scroll-Driven Animations (`animation-timeline: scroll()`) which run on the compositor thread entirely off the main thread. Browser support is now good in Chrome/Edge (the majority of student browsers).
- If using Framer Motion, limit to simple opacity/transform transitions on `whileInView` with `once: true` (animate once, not on every scroll pass).
- Set a performance budget: no animation should cause a frame drop below 30fps on a mid-range device.
- Provide `prefers-reduced-motion` media query support -- some students use accessibility settings.

**Warning signs:**
- Animations trigger on every scroll direction change (not `once`).
- JavaScript bundle includes a large animation library (Framer Motion is 30KB+ gzipped) for simple fade-ins that CSS can handle.
- Chrome DevTools Performance tab shows long tasks during scroll.
- Janky scrolling when throttling CPU to 4x slowdown in DevTools.

**Phase to address:**
Component Development phase -- establish animation patterns early. Create a shared `FadeInOnScroll` component using CSS/Intersection Observer and reuse it everywhere.

---

### Pitfall 5: Mobile Experience is an Afterthought

**What goes wrong:**
The page looks great on desktop during development but breaks on mobile: horizontal overflow from wide screenshots, hero text too small to read, CTA buttons too small to tap, the screenshot showcase is a horizontal scroll that nobody discovers, and the form is painful to fill on a phone keyboard. Given that 83% of landing page traffic comes from mobile and students disproportionately browse on phones, this is catastrophic.

**Why it happens:**
Developers work on desktop monitors and "check mobile later." By then, the desktop layout is locked in and mobile becomes a shrunken version rather than a designed experience. Desktop conversion rates average 4.8-5% vs mobile's 2.5-2.9% -- largely because of poor mobile experiences, not inherent mobile limitations.

**How to avoid:**
- Design mobile-first with Tailwind's responsive utilities. Start with the `sm:` breakpoint and add complexity for larger screens.
- App screenshots need special mobile treatment: show one screenshot at a time in a swipeable carousel on mobile, not a grid. A single screenshot at full phone width is more impactful than four tiny thumbnails.
- CTA buttons must be at least 48px tall (Google's minimum tap target) and full-width on mobile.
- Test the form on an actual phone. Auto-capitalize email fields? Keyboard type correct? Submit button visible without scrolling past the keyboard?
- Hero section on mobile: headline + CTA visible without scrolling. Screenshot can go below the fold on mobile -- the message matters more.

**Warning signs:**
- No mobile-specific layout decisions in Tailwind classes (everything is responsive by scaling, not by redesigning).
- Screenshots displayed in a multi-column grid on mobile.
- Lighthouse mobile score more than 15 points below desktop score.
- Horizontal scrollbar appears on any mobile viewport.

**Phase to address:**
Every phase -- enforce mobile-first from the foundation. But specifically validate during a dedicated responsive QA pass before launch.

---

### Pitfall 6: Missing or Weak Social Proof for a Pre-Launch Product

**What goes wrong:**
The page showcases features beautifully but provides zero evidence that anyone has actually used TermPulse. Students are skeptical of productivity apps (they have seen dozens) and without social proof, the page reads as aspirational marketing. Research shows 19-34% conversion lift from effective social proof, and its absence is a significant trust gap.

**Why it happens:**
TermPulse is in a pre-tester phase, so there are no testimonials, no download counts, no app store ratings. Developers skip social proof entirely because they think they have nothing to show.

**How to avoid:**
- Leverage what exists: TermPulse is a mature app (v1.8.0+6, 28K+ LOC, 11 milestones shipped). Frame this as credibility: "Built over 11 development cycles" or "Refined through 18 months of development."
- Use the live web app as proof: "Try the live demo at term-pulse.web.app" is more convincing than any testimonial.
- Show real data from the app if possible: "Students using TermPulse improved their estimation accuracy by X% over Y weeks" (if this data exists from personal use).
- Once early testers provide feedback, add 2-3 short quotes immediately. Even informal feedback ("This actually made me realize how bad I am at estimating" -- Beta Tester) works.
- Display the feature count or capability set as implicit proof of maturity: real screenshots of a polished, feature-rich app are themselves a form of social proof.

**Warning signs:**
- No section between features and the signup form that builds trust.
- Page relies entirely on self-reported claims ("TermPulse is great because...").
- No link to the live web app anywhere on the page.

**Phase to address:**
Content phase -- plan social proof strategy before building. Even placeholder sections ensure the layout accommodates proof elements that can be swapped in as testers provide feedback.

---

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Hardcoded copy in components | Faster initial build | Every text change requires code changes; impossible to A/B test | MVP only -- extract to a content config file before adding a second page |
| Using `<img>` instead of `next/image` | Simpler, no sizing hassles | No automatic WebP conversion, no responsive sizing, no lazy loading, failed Core Web Vitals | Never for screenshots; acceptable for tiny icons under 5 KB |
| Inline styles instead of Tailwind classes | Quick one-off fixes | Inconsistent styling, no design system, harder to maintain responsive breakpoints | Never -- Tailwind is already the rapid-styling solution |
| Skipping `metadata` export in layout/page | No visible breakage | Poor SEO, missing Open Graph tags, ugly social media previews when students share the link | Never -- metadata takes 5 minutes to add and is critical for social sharing |
| Client-side-only form validation | Quick to implement | Spam submissions, broken form state, no server-side fallback | Acceptable for MVP if honeypot field is present; add server validation in form service config |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| Formspree | Leaving the form endpoint exposed without domain restriction, allowing spam bots to submit from any origin | Enable "Restrict to Domain" in Formspree dashboard immediately after creating the form. Add honeypot field `_gotcha` hidden with CSS. |
| Formspree | Default form submission redirects to Formspree's "Thank You" page, breaking the single-page experience | Use Formspree's AJAX submission mode (`fetch` to the endpoint with `Accept: application/json` header) to handle success/error states in-page. |
| Vercel | Deploying with `next.config.js` `output: 'export'` for static export but then needing API routes for form handling | For this project, static export is fine -- form handling is delegated to Formspree. Do not add API routes unless needed. Use `output: 'export'` for fastest CDN delivery. |
| Vercel | Not configuring custom domain or preview URLs, leading to ugly `project-name.vercel.app` links shared with potential testers | Set up a clean subdomain or custom domain early. The URL students see affects perceived legitimacy. |
| next/image with static export | `next/image` default optimization requires a Next.js server; static export breaks the optimization pipeline | Use `images: { unoptimized: true }` in `next.config.js` for static export, but pre-optimize all images at build time using a tool like `sharp` or export pre-sized WebP images manually. |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Shipping full Framer Motion bundle for simple fade-ins | 30-50 KB added to JS bundle; longer Time to Interactive | Use CSS animations with Intersection Observer for fade-in/slide-in. Reserve Framer Motion only if complex gesture animations are truly needed. | Immediately on mobile -- every KB matters on 3G connections |
| Unoptimized Google Fonts loading | Flash of Unstyled Text (FOUT) or Flash of Invisible Text (FOIT); render-blocking CSS | Use `next/font` to self-host fonts with `display: swap`. Limit to 2 font weights maximum. | Noticeable on first visit with cold cache; blocks rendering for 100-500ms |
| Client-side analytics scripts blocking render | Added tracking scripts (Google Analytics, Hotjar) load synchronously and delay First Contentful Paint | Load analytics with `next/script` strategy `afterInteractive` or `lazyOnload`. For a pre-launch page, consider skipping analytics entirely until traffic justifies it. | Immediately -- analytics scripts are 30-80 KB and block rendering |
| Large hero background image or video | LCP spikes to 4+ seconds on mobile; excessive data usage for students on limited plans | Use a solid color or CSS gradient for the hero background. If an image is needed, compress aggressively and use `<link rel="preload">`. Never autoplay video on landing pages. | On any connection slower than 10 Mbps |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Exposing Formspree form ID in client code without domain restriction | Spam bots scrape the endpoint and flood submissions, burning through free-tier limits (50 submissions/month on Formspree free) | Enable domain restriction in Formspree dashboard. Add honeypot field. Monitor submission count weekly. |
| No HTTPS or mixed content from external images | Browser warnings scare students away; "Not Secure" label destroys trust | Vercel provides HTTPS by default. Ensure all external resources (fonts, images, links) use HTTPS. |
| Collecting email without GDPR compliance | Legal risk if any EU students sign up (likely, given university audience) | Add a consent checkbox ("I agree to receive tester invite emails") and a brief privacy statement. Do not pre-check the box. Include an unsubscribe mechanism in follow-up emails. |
| Linking to the live web app (`term-pulse.web.app`) without checking its current state | If the web app has bugs, errors, or loads slowly, it undermines the landing page's entire pitch | Verify the web app is in a presentable state before linking. Consider linking with a disclaimer: "Live preview -- best experienced on desktop." |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Feature list reads like a spec sheet ("iCal upload, drag-to-day scheduling, bias-adjusted hints") | Students do not know what these features mean or why they matter; eyes glaze over | Frame every feature as a benefit: "Import your university calendar so nothing falls through the cracks" instead of "iCal calendar upload" |
| "How It Works" section uses abstract diagrams or flowcharts | Students skip it because it looks like homework | Show 3 concrete steps with real screenshots: (1) "Estimate how long your essay will take," (2) "Track the actual time," (3) "See where you were wrong -- and get smarter next week" |
| Auto-rotating screenshot carousel | Users cannot control the pace; they miss screenshots they wanted to examine; carousel interaction rate is notoriously low (1-2%) | Use a static grid on desktop or a swipeable (user-controlled) carousel on mobile with clear pagination dots |
| Full navigation bar with multiple links | Distracts from the single conversion goal (sign up as tester); every link is an exit point | Minimal sticky header: logo + single CTA button ("Get Early Access"). No multi-page navigation -- this is a single-page site. |
| Using corporate/formal tone for a student audience | Feels disconnected; students distrust marketing-speak | Use conversational, peer-level language. "We know you tell yourself the assignment will take 2 hours. It never does." not "TermPulse leverages data-driven insights to optimize your scheduling workflow." |

## "Looks Done But Isn't" Checklist

- [ ] **Open Graph / Social Meta Tags:** Often missing -- verify that sharing the URL on WhatsApp/Discord/Instagram shows a proper preview with title, description, and image. Students share via social more than email.
- [ ] **Favicon and App Icon:** Often left as the default Next.js icon -- add TermPulse's app icon as favicon, apple-touch-icon, and PWA manifest icon.
- [ ] **404 Page:** If someone mislinks to `/features` or `/about`, they hit an ugly default error. Add a styled 404 that redirects to the main page.
- [ ] **Form Success State:** After submitting the interest form, what happens? Many landing pages show nothing or redirect away. Show an in-page success message: "You're in! We'll email you when testing opens."
- [ ] **Form Error State:** What if Formspree is down or the network fails? Show a helpful error, not a silent failure or browser error.
- [ ] **Responsive Images at All Breakpoints:** Screenshots look fine at 1440px and 375px but break at 768px (iPad). Test at tablet breakpoints too.
- [ ] **Link to Live Web App Actually Works:** Verify `term-pulse.web.app` loads correctly and is not behind auth or in a broken state.
- [ ] **Accessibility Basics:** Color contrast on terracotta palette meets WCAG AA (4.5:1 for text). Alt text on all screenshots. Form labels linked to inputs. Focus states visible for keyboard navigation.
- [ ] **Loading State:** Between static page load and any client-side hydration, ensure no content flickers or shifts. Especially relevant if using scroll animations that initialize on mount.

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Unoptimized images shipped to production | LOW | Run all images through WebP conversion, add `next/image` with proper sizing, redeploy. 1-2 hour fix. |
| Poor hero messaging discovered post-launch | LOW | Copy is just text -- update the headline/subheadline, redeploy. The cost is the lost conversions before the fix. |
| Form spam flooding Formspree | LOW | Enable domain restriction and honeypot in Formspree dashboard (5 minutes). Delete spam submissions. If free tier limit burned, upgrade or switch to Formspark. |
| Scroll animation jank discovered on real devices | MEDIUM | Requires refactoring JS animations to CSS. If using Framer Motion throughout, this means replacing animation library usage across multiple components. Budget 4-6 hours. |
| Mobile layout broken at launch | MEDIUM | Requires reworking grid layouts and screenshot display. If desktop-first was the approach, this can take 1-2 days to properly fix rather than just shrink. |
| Missing social meta tags discovered when students share the link | LOW | Add `metadata` export to `layout.tsx` with Open Graph tags and a preview image. 30-minute fix + redeploy. |
| GDPR complaint from EU student | HIGH | Retroactive compliance is messy -- need to add consent mechanism, privacy policy, and potentially notify affected individuals. Prevent this by building consent in from the start. |

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Unoptimized screenshots | Foundation/Setup | Lighthouse Performance score >= 90 on mobile; LCP < 2.5s |
| Weak hero messaging | Content/Copy | 5-second test with 3 non-technical students; they can articulate the value prop |
| Overloaded signup form | Form Implementation | Form has <= 3 visible fields; completion rate > 40% |
| Scroll animation jank | Component Development | Smooth 60fps scroll on Chrome DevTools with 4x CPU throttle |
| Mobile-last design | Every phase (enforced) | Lighthouse mobile score within 5 points of desktop; no horizontal overflow at 320px-428px widths |
| Missing social proof | Content/Design | At least one trust-building element between features section and signup form |
| Missing OG/social meta | Pre-launch QA | Share URL in Discord/WhatsApp and verify preview card renders correctly |
| Form spam exposure | Form Implementation | Domain restriction enabled in Formspree; honeypot field present |
| GDPR non-compliance | Form Implementation | Consent checkbox present; privacy statement visible near form |
| Accessibility failures | Pre-launch QA | axe DevTools audit returns zero critical violations; color contrast passes on terracotta palette |

## Sources

- [Moosend: 10 Landing Page Mistakes to Avoid](https://moosend.com/blog/landing-page-mistakes/)
- [Zoho: 13 Common Landing Page Mistakes 2026](https://www.zoho.com/landingpage/landing-page-mistakes.html)
- [Hostinger: 2026 Landing Page Statistics](https://www.hostinger.com/tutorials/landing-page-statistics)
- [DebugBear: Next.js Image Optimization](https://www.debugbear.com/blog/nextjs-image-optimization)
- [Pagepro: 10 Common Next.js Mistakes That Hurt Core Web Vitals](https://pagepro.co/blog/common-nextjs-mistakes-core-web-vitals/)
- [Chrome Developers: Scroll-Driven Animations Performance](https://developer.chrome.com/blog/scroll-animation-performance-case-study)
- [Formspree: How to Prevent Spam](https://help.formspree.io/hc/en-us/articles/360017735154-How-to-prevent-spam)
- [Screenhance: How to Display Screenshots on SaaS Landing Pages](https://screenhance.com/blog/saas-landing-page-screenshots)
- [Unicorn Platform: Landing Page Conversion Optimization 2026](https://unicornplatform.com/blog/landing-page-conversion-optimization-in-2026/)
- [Lovable: Landing Page Best Practices 2026](https://lovable.dev/guides/landing-page-best-practices-convert)

---
*Pitfalls research for: TermPulse promotional landing page*
*Researched: 2026-04-03*
