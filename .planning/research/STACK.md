# Technology Stack

**Project:** TermPulse Promotional Landing Page
**Researched:** 2026-04-03

## Recommended Stack

### Core Framework

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Next.js | 15.x (latest stable) | React framework, SSG, routing | Already decided in PROJECT.md. App Router with static export is the right fit for a promotional page -- pre-rendered HTML, zero server cost, excellent SEO. Vercel-native. | HIGH |
| React | 19.x | UI library | Ships with Next.js 15. Server Components are default but this page is mostly client-interactive (animations, form). Use `"use client"` where needed. | HIGH |
| TypeScript | 5.x | Type safety | Default with `create-next-app`. Catches bugs at build time, improves DX with autocompletion. No reason to skip it. | HIGH |

### Styling

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Tailwind CSS | 4.x | Utility-first CSS | v4 is stable (released Jan 2025). 5x faster builds, CSS-native config via `@theme` directive -- no `tailwind.config.ts` needed. Perfect for rapid, responsive landing page development. Ships by default with `create-next-app`. | HIGH |

### Animation

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Motion (formerly Framer Motion) | 12.x | Scroll animations, section reveals, hero transitions | The standard React animation library (22M+ weekly npm downloads). Declarative API integrates naturally with React component model. Use `motion/react` import path. Handles scroll-triggered reveals, layout animations, and enter/exit transitions with minimal code. | HIGH |

### Forms & Validation

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| react-hook-form | 7.x | Form state management | Lightweight (~9KB), uncontrolled-input architecture means minimal re-renders. Perfect for a single interest signup form. 40M+ weekly downloads, battle-tested. | HIGH |
| Zod | 4.x | Schema validation | TypeScript-first validation. v4 is 6.5x faster than v3 with 57% smaller bundle. Pairs with react-hook-form via `@hookform/resolvers`. Validates email, platform preference, etc. at the schema level. | HIGH |
| @hookform/resolvers | latest | Zod-to-react-hook-form bridge | Glue library connecting Zod schemas to react-hook-form. Eliminates manual validation wiring. | HIGH |

### Form Submission Backend

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Web3Forms | Free tier | Serverless form endpoint | 250 submissions/month free -- more than enough for a tester signup page. No backend code needed: POST form data to their API, receive submissions in email. No database, no auth, no server. Simpler than Formspree and more generous free tier. | MEDIUM |

**Fallback:** If Web3Forms proves limiting, a Next.js API Route + Resend (email API, 100 emails/day free) is a self-hosted alternative that stays within Vercel free tier. But Web3Forms is simpler to start with.

### Images & Assets

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| next/image | (built-in) | Image optimization | Automatic WebP/AVIF conversion, responsive srcsets, lazy loading. Use `priority` prop on hero image only. Critical for Core Web Vitals on a screenshot-heavy landing page. | HIGH |
| @next/font (next/font) | (built-in) | Font optimization | Self-hosts Google Fonts with zero layout shift. Use Inter or similar clean sans-serif that fits the warm, student-friendly tone. | HIGH |

### Icons

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| lucide-react | latest | SVG icons | Tree-shakeable, consistent design system. Only bundles icons you import. Lighter than FontAwesome, more complete than heroicons. | MEDIUM |

### SEO & Metadata

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Next.js Metadata API | (built-in) | SEO, Open Graph, Twitter cards | App Router's `metadata` export handles title, description, OG images natively. No third-party SEO library needed. | HIGH |

### Development Tooling

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| ESLint | latest | Linting | Ships with `create-next-app`. next/core-web-vitals config catches performance issues. | HIGH |
| Turbopack | (built-in) | Dev server bundler | Default in Next.js 15. Significantly faster HMR than Webpack. No config needed. | HIGH |

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Styling | Tailwind CSS v4 | CSS Modules, styled-components | Tailwind is faster for landing pages -- no context-switching between files. CSS-in-JS (styled-components) has SSR hydration complexity and larger bundles. |
| Styling | Tailwind CSS v4 | shadcn/ui | shadcn is great for app UIs but overkill for a landing page. We need custom sections, not pre-built form components. Individual shadcn components can be pulled in if needed later. |
| Animation | Motion 12.x | GSAP | GSAP is more powerful for complex timelines but requires imperative ref-based code in React. Motion's declarative API is a better DX fit for section reveals and scroll animations on a landing page. GSAP licensing is also more restrictive. |
| Animation | Motion 12.x | CSS animations only | Not enough for scroll-triggered reveals, staggered children, or layout transitions without significant custom code. |
| Forms | react-hook-form + Zod | Formik | Formik has larger bundle, more re-renders, and is in maintenance mode. react-hook-form is the clear community standard in 2025-2026. |
| Form backend | Web3Forms | Formspree | Formspree free tier is only 50 submissions/month vs Web3Forms' 250. Both are similar in concept. |
| Form backend | Web3Forms | Next.js API Route + database | Unnecessary complexity for collecting tester interest. No database needed -- email delivery is sufficient. |
| Framework | Next.js 15 | Astro | Astro is excellent for static sites but PROJECT.md already specifies Next.js. Staying with Next.js also means native Vercel integration and React ecosystem compatibility. |
| Icons | lucide-react | react-icons | react-icons bundles multiple icon sets, larger install. lucide-react is focused and tree-shakeable. |

## What NOT to Use

| Technology | Why Avoid |
|------------|-----------|
| styled-components / Emotion | SSR hydration issues with App Router, larger bundles, slower DX for landing pages vs Tailwind utilities. |
| Redux / Zustand | No global state needed. A landing page has no complex client state beyond a single form. |
| Next.js Pages Router | Legacy. App Router is the default and future of Next.js. |
| Contentful / Sanity CMS | Out of scope per PROJECT.md. Content is static and developer-managed. |
| Google Analytics (classic) | Use Vercel Analytics (free tier) instead if analytics are needed -- simpler, privacy-friendly, no cookie banner needed. |
| jQuery / Bootstrap | Legacy approaches. Tailwind + React replaces both entirely. |
| next-seo package | Unnecessary -- Next.js 15 App Router has built-in Metadata API that does everything next-seo did. |

## Installation

```bash
# Project scaffold (interactive prompts -- select TypeScript, Tailwind, ESLint, App Router, src/ dir)
npx create-next-app@latest term-pulse-webpage

# Animation
npm install motion

# Forms & validation
npm install react-hook-form zod @hookform/resolvers

# Icons
npm install lucide-react
```

No additional configuration files needed for Tailwind CSS v4 -- it uses CSS-native `@theme` directives in your stylesheet instead of `tailwind.config.ts`.

## Key Version Notes

- **Next.js 15 vs 16:** Next.js 16 exists but 15.x is the mature, stable choice. v16 is too fresh for a production landing page (released late 2025). Stick with 15.x.
- **Motion 12.x:** The `framer-motion` npm package still works but the canonical package is now `motion`. Import from `motion/react`.
- **Zod 4.x:** Major upgrade from v3. If any tutorial references Zod 3 patterns, the v4 API is largely compatible but check the migration guide.
- **Tailwind CSS v4:** No `tailwind.config.ts` or `tailwind.config.js`. All configuration happens in CSS via `@theme`. This is a significant change from v3 tutorials.

## Sources

- [Next.js Installation Docs](https://nextjs.org/docs/app/getting-started/installation) -- current setup guide
- [Tailwind CSS v4.0 Release](https://tailwindcss.com/blog/tailwindcss-v4) -- v4 features and migration
- [Motion (formerly Framer Motion)](https://motion.dev/) -- animation library docs
- [react-hook-form](https://react-hook-form.com/) -- form library
- [Zod v4 Release Notes](https://zod.dev/v4) -- validation library
- [Web3Forms](https://web3forms.com/) -- form submission service
- [Web3Forms Pricing](https://web3forms.com/pricing) -- free tier: 250 submissions/month
- [npm: motion 12.38.0](https://www.npmjs.com/package/motion) -- latest version
- [npm: react-hook-form 7.72.0](https://www.npmjs.com/package/react-hook-form) -- latest version
- [npm: zod 4.3.6](https://www.npmjs.com/package/zod) -- latest version
