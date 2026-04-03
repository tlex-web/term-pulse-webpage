# Phase 2: Static Content Sections - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-03
**Phase:** 02-static-content-sections
**Areas discussed:** Hero layout & screenshot placement, Feature cards visual treatment, How-it-works flow visualization, Footer & social proof arrangement

---

## Hero Layout & Screenshot Placement

### Hero Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Split layout | Text on left, screenshot in device mockup on right. Classic SaaS pattern. | ✓ |
| Stacked / centered | Centered headline and CTAs on top, screenshot below. More dramatic. | |
| Text-only hero | No screenshot in hero, rely on headline impact alone. | |

**User's choice:** Split layout
**Notes:** None

### Device Mockup Style

| Option | Description | Selected |
|--------|-------------|----------|
| Phone frame | Screenshot inside a minimal phone bezel/frame. | ✓ |
| Floating screenshot | Rounded corners and shadow, no device frame. | |
| Multiple devices | Phone + tablet or browser showing cross-platform. | |

**User's choice:** Phone frame
**Notes:** None

### Mobile Responsive Behavior

| Option | Description | Selected |
|--------|-------------|----------|
| Stack: text first, mockup below | Headline and CTAs first, mockup scrolls in below. | ✓ |
| Hide mockup on mobile | Only headline and CTAs on mobile. | |
| Mockup above text | Lead with visual, text below. | |

**User's choice:** Stack: text first, mockup below
**Notes:** None

### Screenshot Placeholder

| Option | Description | Selected |
|--------|-------------|----------|
| Gradient placeholder box | Terracotta-tinted gradient in phone frame shape. | |
| Wireframe illustration | Simple line drawing suggesting an app screen. | ✓ |
| Skip until screenshots ready | Leave mockup area empty. | |

**User's choice:** Wireframe illustration
**Notes:** None

---

## Feature Cards Visual Treatment

### Icon Rendering

| Option | Description | Selected |
|--------|-------------|----------|
| Lucide icons in colored circle | Actual lucide-react icons inside terracotta-tinted circle background. | ✓ |
| Lucide icons standalone | Icons directly without background shape. | |
| Emoji or custom illustrations | Emoji or SVG illustrations instead of lucide icons. | |

**User's choice:** Lucide icons in colored circle
**Notes:** None

### Card Layout

| Option | Description | Selected |
|--------|-------------|----------|
| 3-column grid | 3 cards in a row on desktop, 1-column on mobile. Current layout. | ✓ |
| Alternating rows | Full-width rows with alternating left-right layout. | |
| Single featured + 2 smaller | Estimation feedback loop gets larger card, others smaller. | |

**User's choice:** 3-column grid
**Notes:** None

---

## How-it-Works Flow Visualization

### Step Presentation

| Option | Description | Selected |
|--------|-------------|----------|
| Horizontal steps with connectors | 4 steps in a row with arrows/dotted lines. Stacks vertically on mobile. | ✓ |
| Grid cards (current) | 4-column card grid with numbered circles. | |
| Vertical timeline | Steps listed vertically with connecting line on left. | |

**User's choice:** Horizontal steps with connectors
**Notes:** None

### Connector Style

| Option | Description | Selected |
|--------|-------------|----------|
| Dotted line with arrow | Subtle dotted/dashed line with chevron. Terracotta-muted color. | ✓ |
| Solid arrow | Bold solid arrow between steps. | |
| Numbered only, no connectors | Circles imply sequence without explicit lines. | |

**User's choice:** Dotted line with arrow
**Notes:** None

---

## Footer & Social Proof Arrangement

### Social Proof Placement

| Option | Description | Selected |
|--------|-------------|----------|
| Stats bar between hero and features | Horizontal row on secondary background, trust bridge before features. | ✓ |
| Inline in footer | Stats in footer alongside copyright and links. | |
| Inside hero section | Small stats row below CTAs in hero. | |

**User's choice:** Stats bar between hero and features
**Notes:** None

### Footer Structure

| Option | Description | Selected |
|--------|-------------|----------|
| Simple single-row | Left: logo/tagline, right: links and copyright. Minimal. | ✓ |
| Two-column footer | Left: branding, right: links and legal. | |
| Multi-section footer | Multiple columns like full SaaS site. | |

**User's choice:** Simple single-row
**Notes:** None

### Footer CTA

| Option | Description | Selected |
|--------|-------------|----------|
| Include a small CTA | Secondary-style "Sign up" button in footer. | ✓ |
| No CTA in footer | Purely informational footer. | |

**User's choice:** Include a small CTA
**Notes:** None

### Secondary CTA Style

| Option | Description | Selected |
|--------|-------------|----------|
| Outlined button | Existing secondary Button variant — terracotta border, no fill. | ✓ |
| Ghost/text link with arrow | "Try it on the web →" as text link. | |
| Same style, different color | Both filled, secondary uses muted neutral. | |

**User's choice:** Outlined button
**Notes:** None

---

## Claude's Discretion

- Icon-to-component mapping approach
- Phone frame bezel styling and proportions
- Connector arrow/line implementation details
- Wireframe illustration approach for hero placeholder

## Deferred Ideas

None — discussion stayed within phase scope
