# Architecture Research

**Domain:** Promotional landing page / product showcase (Next.js App Router)
**Researched:** 2026-04-03
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Page Layer (app/)                         │
│  ┌───────────────────────────────────────────────────────┐   │
│  │  layout.tsx (root layout: fonts, metadata, body)      │   │
│  │  page.tsx (single-page composition of all sections)   │   │
│  └───────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│                  Section Components Layer                     │
│  ┌─────────┐ ┌──────────┐ ┌───────────┐ ┌──────────────┐   │
│  │  Hero   │ │ Features │ │ HowItWorks│ │ Screenshots  │   │
│  └─────────┘ └──────────┘ └───────────┘ └──────────────┘   │
│  ┌─────────┐ ┌──────────┐                                   │
│  │ SignUp  │ │  Footer  │                                   │
│  │  Form   │ │          │                                   │
│  └─────────┘ └──────────┘                                   │
├─────────────────────────────────────────────────────────────┤
│                    Shared UI Components                       │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌─────────┐ ┌────────┐  │
│  │ Button │ │  Badge │ │  Card  │ │Container│ │ Image  │  │
│  └────────┘ └────────┘ └────────┘ └─────────┘ └────────┘  │
├─────────────────────────────────────────────────────────────┤
│                    Navigation (Navbar)                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Fixed header: logo, section links, CTA button         │  │
│  │ Mobile: hamburger menu with slide-out or overlay      │  │
│  └───────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│                  External Integration                        │
│  ┌──────────────────┐  ┌─────────────────────────────────┐  │
│  │ Form Submission  │  │  Static Assets (images, fonts)  │  │
│  │ (Server Action   │  │  (public/ folder, next/image)   │  │
│  │  or Formspree)   │  │                                 │  │
│  └──────────────────┘  └─────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Server/Client | Notes |
|-----------|----------------|---------------|-------|
| `layout.tsx` | Root HTML structure, font loading, global metadata | Server | Wraps all pages; sets `<html>`, `<body>`, OG tags |
| `page.tsx` | Composes all section components in order | Server | Single page; no routing needed |
| `Navbar` | Fixed navigation with section anchors and mobile menu | Client | Needs `'use client'` for mobile toggle and scroll spy |
| `Hero` | Headline, subheadline, primary CTA button | Server | Above the fold; pure markup, no interactivity |
| `Features` | Grid/cards showcasing TermPulse's key features | Server | Static content; icon + title + description cards |
| `HowItWorks` | Step-by-step estimation feedback loop explanation | Server | Numbered steps or timeline visual |
| `Screenshots` | App screenshot gallery/carousel | Client | If carousel: needs `'use client'`; if static grid: Server |
| `SignupForm` | Tester interest form (email, platform, interests) | Client | Needs `'use client'` for form state, validation, submission |
| `Footer` | Links, legal, branding | Server | Static content |
| `Container` | Max-width wrapper with consistent padding | Server | Reused by every section for layout consistency |
| `Button` | Styled button/link with variants (primary, secondary) | Server | Pure presentational |

## Recommended Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata, global styles)
│   ├── page.tsx            # Landing page (composes all sections)
│   ├── globals.css         # Tailwind directives + custom CSS variables
│   ├── icon.svg            # Favicon
│   └── actions/
│       └── signup.ts       # Server Action for form submission
├── components/
│   ├── sections/           # Full-page sections (one per visual block)
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Screenshots.tsx
│   │   ├── SignupForm.tsx
│   │   └── Footer.tsx
│   ├── layout/             # Structural components
│   │   ├── Navbar.tsx
│   │   └── Container.tsx
│   └── ui/                 # Small reusable primitives
│       ├── Button.tsx
│       ├── Badge.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       └── Select.tsx
├── lib/
│   ├── constants.ts        # Site copy, feature lists, nav items
│   └── utils.ts            # cn() helper (clsx + tailwind-merge)
├── public/
│   ├── screenshots/        # App screenshots (optimized PNGs/WebP)
│   └── logo.svg            # TermPulse logo
├── tailwind.config.ts      # Terracotta palette, custom theme
└── next.config.ts          # Next.js config (static export if needed)
```

### Structure Rationale

- **`components/sections/`:** Each section is a self-contained visual block that maps 1:1 to a scroll section on the page. This makes it trivial to reorder, add, or remove sections in `page.tsx`.
- **`components/ui/`:** Small primitives reused across sections. Keeps sections focused on layout/content, not styling button variants.
- **`components/layout/`:** Structural wrappers (Navbar, Container) that are not page sections themselves but provide consistent framing.
- **`lib/constants.ts`:** All copywriting text and feature data lives here, not inline in components. This makes content updates trivial and keeps components purely presentational.
- **`app/actions/`:** Server Actions for form handling. Keeps server-side logic out of components.

## Architectural Patterns

### Pattern 1: Server Components by Default, Client Islands for Interactivity

**What:** Every component is a React Server Component unless it needs browser APIs, event handlers, or state. Only `Navbar` (mobile menu toggle, scroll spy) and `SignupForm` (form state/validation) need `'use client'`.
**When to use:** Always on a landing page. Most content is static.
**Trade-offs:** Minimal JS shipped to browser (fast LCP), but you must be intentional about the server/client boundary. Client components cannot import server components directly.

**Example:**
```typescript
// components/sections/Hero.tsx — Server Component (default, no directive needed)
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/layout/Container';

export function Hero() {
  return (
    <section id="hero" className="pt-24 pb-16">
      <Container>
        <h1 className="text-4xl font-bold">Stop guessing how long things take</h1>
        <p className="mt-4 text-lg text-muted-foreground">...</p>
        <Button href="#signup" size="lg">Join the beta</Button>
      </Container>
    </section>
  );
}
```

### Pattern 2: Content-as-Data Separation

**What:** Extract all copy, feature descriptions, and structured content into a `constants.ts` file. Components consume arrays/objects and render them, rather than having text hardcoded in JSX.
**When to use:** Any page with repetitive structures (feature cards, steps, FAQ items).
**Trade-offs:** Slightly more indirection, but makes content updates fast and enables easy iteration on copy without touching component logic.

**Example:**
```typescript
// lib/constants.ts
export const FEATURES = [
  {
    icon: 'timer',
    title: 'Time Tracking',
    description: 'Track actual time spent on tasks with a built-in timer or manual entry.',
  },
  {
    icon: 'chart',
    title: 'Estimation Insights',
    description: 'See how your estimates compare to reality, broken down by task type.',
  },
  // ...
] as const;

// components/sections/Features.tsx
import { FEATURES } from '@/lib/constants';
import { Card } from '@/components/ui/Card';

export function Features() {
  return (
    <section id="features" className="py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feature) => (
          <Card key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}
```

### Pattern 3: Section-Based Single Page with Anchor Navigation

**What:** The entire landing page is one route (`page.tsx`) that renders all sections sequentially. Navigation uses `#anchor` links to scroll to sections. No client-side routing needed.
**When to use:** Any promotional single-page site.
**Trade-offs:** Simple, fast, good for SEO (single page = single crawl). For very long pages, consider lazy loading below-the-fold sections, but for a landing page of 5-6 sections this is unnecessary.

**Example:**
```typescript
// app/page.tsx
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Screenshots } from '@/components/sections/Screenshots';
import { SignupForm } from '@/components/sections/SignupForm';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <HowItWorks />
      <Screenshots />
      <SignupForm />
      <Footer />
    </main>
  );
}
```

### Pattern 4: Responsive Design via Tailwind Breakpoint Utilities

**What:** Use Tailwind's mobile-first responsive prefixes (`sm:`, `md:`, `lg:`) directly in class names rather than custom media queries or CSS-in-JS. Design mobile layout first, then add breakpoints for larger screens.
**When to use:** Always with Tailwind CSS.
**Trade-offs:** Class strings can get long, but `cn()` helper (clsx + tailwind-merge) keeps them manageable. No separate CSS files to maintain.

**Responsive breakpoints for this project:**
- **Mobile (default):** Single column, stacked layout, hamburger nav
- **`md:` (768px+):** Two-column grids, side-by-side hero content, expanded nav
- **`lg:` (1024px+):** Three-column feature grid, wider container, more whitespace

## Data Flow

### Page Render Flow (Static)

```
Build Time (next build)
    ↓
layout.tsx renders shell (fonts, metadata, <body>)
    ↓
page.tsx renders all section components in order
    ↓
Each section reads from lib/constants.ts (build-time, no fetch)
    ↓
Static HTML + minimal JS bundle output
    ↓
Deploy to Vercel CDN → served as static files
```

### Form Submission Flow

```
User fills out SignupForm (Client Component)
    ↓
Client-side validation (required fields, email format)
    ↓
Option A: Server Action              Option B: External Service
    ↓                                     ↓
app/actions/signup.ts                POST to Formspree/similar
    ↓                                     ↓
Server-side validation               Service stores submission
    ↓                                     ↓
Forward to email/webhook/store       Email notification to developer
    ↓
Return success/error to client
    ↓
SignupForm shows confirmation or error message
```

**Recommended: Server Action** (Option A). It keeps the form handling within the Next.js project, works with progressive enhancement (form submits even without JS), and avoids third-party service dependency. The Server Action can forward submissions via email (Resend/Nodemailer) or store them in a lightweight service. However, if the project is deployed as a pure static export (`output: 'export'`), Server Actions will not work and Formspree/similar is the right choice.

### Navigation Flow

```
User clicks nav link (e.g., "#features")
    ↓
Browser smooth-scrolls to <section id="features">
    ↓
(Optional) Navbar highlights active section via Intersection Observer
```

### Key Data Flows

1. **Content to UI:** `lib/constants.ts` (feature list, steps, nav items) is imported at build time by section components. No runtime fetching. Data flows one direction: constants file into component props into rendered HTML.
2. **Form to developer:** User input flows from SignupForm client component through Server Action (or external service) to developer notification. The only runtime data flow on the entire page.
3. **Scroll to navigation:** Intersection Observer in Navbar watches section elements. When a section enters viewport, Navbar updates active state. One-way observation, no state propagation back to sections.

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| Single landing page (now) | Single `page.tsx`, all sections inline, static output. No complexity needed. |
| Add blog/changelog later | Add `app/blog/` route with MDX. Layout already supports multiple pages. No refactoring of landing page needed. |
| Multiple product pages | Extract shared sections into composable templates. Keep section components generic enough to accept different content via props. |
| Internationalization | Use `next-intl` with `[locale]` route segment. Content moves from `constants.ts` to translation JSON files. Component structure unchanged. |

### Scaling Priorities

1. **First bottleneck:** Image optimization. App screenshots will be the heaviest assets. Use `next/image` with proper `width`/`height`, WebP format, and `priority` on above-the-fold images. This is day-one important, not a scaling concern.
2. **Second bottleneck:** Form submission reliability. If interest grows, ensure the form handler is resilient (rate limiting, spam protection with honeypot field, confirmation emails).

## Anti-Patterns

### Anti-Pattern 1: Making Everything a Client Component

**What people do:** Add `'use client'` to every component or to the root layout "just to be safe."
**Why it's wrong:** Defeats the purpose of Server Components. Sends unnecessary JavaScript to the browser, hurting LCP and TTI. A landing page should ship near-zero JS for content sections.
**Do this instead:** Only add `'use client'` to the specific components that need interactivity (Navbar mobile toggle, SignupForm). Keep section components as Server Components.

### Anti-Pattern 2: Inline Content in JSX

**What people do:** Hardcode all headline text, feature descriptions, and button labels directly in component JSX.
**Why it's wrong:** Makes copy changes require editing component files. Mixes content concerns with presentation. Makes future i18n painful.
**Do this instead:** Keep structured content in `lib/constants.ts`. Components map over data arrays. Single source of truth for all copy.

### Anti-Pattern 3: Over-Engineering the Single Page

**What people do:** Add a state management library (Zustand, Redux), complex routing, or a CMS for a 5-section landing page.
**Why it's wrong:** Adds complexity, dependencies, and build time for zero benefit. A promotional page has no dynamic data, no user state, and one route.
**Do this instead:** Keep it simple. Static content in constants, Server Components, one Server Action for the form. No state management library needed.

### Anti-Pattern 4: Skipping next/image for Screenshots

**What people do:** Use plain `<img>` tags for app screenshots.
**Why it's wrong:** No automatic optimization, no lazy loading, no responsive sizing, no WebP conversion. Screenshots are typically the largest assets on a landing page.
**Do this instead:** Always use `next/image` with explicit `width`/`height`. Set `priority` on the hero image. Let Next.js handle format conversion and responsive srcsets.

### Anti-Pattern 5: Custom CSS for Responsive Breakpoints

**What people do:** Write custom media queries in CSS modules or styled-components alongside Tailwind.
**Why it's wrong:** Creates two competing responsive systems. Harder to reason about, maintain, and debug. Inconsistent breakpoints.
**Do this instead:** Use Tailwind's responsive prefixes exclusively. Define custom breakpoints in `tailwind.config.ts` if needed. One system, one source of truth.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| Vercel (hosting) | Automatic deploy on git push | Free tier supports static + Server Actions. No config needed beyond `vercel.json` (optional). |
| Form handler (Formspree or Server Action) | POST endpoint or inline `'use server'` function | Server Action preferred if not doing static export. Formspree if static export or simplicity preferred. |
| Email notification (Resend) | Called from Server Action after form submit | Optional. Only needed if Server Action route is used and developer wants email alerts for new signups. |
| Analytics (optional) | `next/script` with Vercel Analytics or Plausible | Privacy-friendly option. Load after page interactive. Not critical for MVP. |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| Section components to UI components | Props (one-way) | Sections pass content/variant props to UI primitives. UI components are stateless. |
| page.tsx to section components | Import + render | No props passed. Sections are self-contained, reading from constants. |
| SignupForm to Server Action | Form submission (HTTP POST) | Client/server boundary. Form data serialized automatically by React. |
| Navbar to page sections | DOM anchors + Intersection Observer | No React state shared. Navbar observes DOM elements by ID. Loose coupling. |
| lib/constants.ts to sections | ES module import | Build-time resolution. No runtime cost. |

## Build Order (Dependency Chain)

The following order respects component dependencies and delivers visible progress early:

```
Phase 1: Foundation (no dependencies)
├── Project scaffolding (next, tailwind, typescript)
├── tailwind.config.ts (terracotta palette, custom theme)
├── app/layout.tsx (root layout, fonts, metadata)
├── app/globals.css (Tailwind directives, CSS variables)
├── components/layout/Container.tsx
└── components/ui/Button.tsx

Phase 2: Static Sections (depends on Phase 1)
├── lib/constants.ts (all content/copy)
├── components/sections/Hero.tsx
├── components/sections/Features.tsx
├── components/sections/HowItWorks.tsx
└── components/sections/Footer.tsx

Phase 3: Interactive Components (depends on Phase 1)
├── components/layout/Navbar.tsx (mobile menu, scroll spy)
├── components/sections/Screenshots.tsx (gallery/carousel)
└── components/ui/Input.tsx, Select.tsx

Phase 4: Form & Integration (depends on Phase 1 + 3)
├── app/actions/signup.ts (Server Action)
├── components/sections/SignupForm.tsx
└── Form submission wiring + validation

Phase 5: Polish (depends on all above)
├── Responsive fine-tuning across breakpoints
├── Smooth scroll behavior + scroll spy active states
├── Image optimization audit (next/image sizes, priority)
├── Metadata + OG image for social sharing
└── Vercel deployment configuration
```

**Ordering rationale:** Foundation first because everything depends on it. Static sections next because they are the bulk of the page and have zero interactivity, making them fast to build and review. Interactive components (Navbar, Screenshots) come third because they need client-side logic. Form last because it involves the most complexity (validation, server communication, error states) and benefits from having the full page context to design against.

## Sources

- [Next.js Official: Project Structure](https://nextjs.org/docs/app/getting-started/project-structure)
- [Next.js Official: App Router Architecture](https://nextjs.org/docs/architecture)
- [Next.js Official: Static Site Generation](https://nextjs.org/docs/pages/building-your-application/rendering/static-site-generation)
- [Next.js App Router Patterns 2026 - DEV Community](https://dev.to/teguh_coding/nextjs-app-router-the-patterns-that-actually-matter-in-2026-146)
- [Next.js Architecture 2026 - Server-First Patterns](https://www.yogijs.tech/blog/nextjs-project-architecture-app-router)
- [Next.js Landing Page Starter Template (ixartz)](https://github.com/ixartz/Next-JS-Landing-Page-Starter-Template)
- [Best Next.js Landing Page Layouts - Zignuts](https://www.zignuts.com/blog/nextjs-landing-page-layouts)
- [Next.js Quick Guide to Server Actions](https://dev.to/alvisonhunter/nextjs-quick-guide-to-server-actions-44an)

---
*Architecture research for: TermPulse promotional landing page*
*Researched: 2026-04-03*
