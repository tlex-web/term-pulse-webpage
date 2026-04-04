# Phase 3: Navigation & Interactive Sections - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-04
**Phase:** 03-navigation-interactive-sections
**Areas discussed:** Navigation header, Mobile menu, Screenshot gallery, FAQ accordion

---

## Navigation Header

### Nav style
| Option | Description | Selected |
|--------|-------------|----------|
| Transparent, then solid on scroll | Starts transparent over hero, transitions to solid cream/white with shadow once user scrolls past hero | ✓ |
| Always solid | Cream/off-white background from the start | |
| Always transparent | Transparent throughout, relying on text contrast | |

**User's choice:** Transparent, then solid on scroll
**Notes:** Recommended option selected

### Logo
| Option | Description | Selected |
|--------|-------------|----------|
| Text wordmark "TermPulse" | Clean text in brand font weight, no logo asset needed | ✓ |
| Icon + text | Small terracotta icon alongside wordmark | |
| Just an icon | Icon only, minimal | |

**User's choice:** Text wordmark "TermPulse"
**Notes:** Recommended option selected

### Active state
| Option | Description | Selected |
|--------|-------------|----------|
| Yes, underline or color change | Active link gets terracotta underline/color change on scroll | ✓ |
| No active highlighting | Links are static | |

**User's choice:** Yes, underline or color change
**Notes:** Recommended option selected

### Nav CTA
| Option | Description | Selected |
|--------|-------------|----------|
| Yes, "Sign Up" as filled button | Last nav item rendered as small primary Button | ✓ |
| All text links | All nav items are uniform text links | |

**User's choice:** Yes, "Sign Up" as filled button
**Notes:** Recommended option selected

---

## Mobile Menu

### Menu style
| Option | Description | Selected |
|--------|-------------|----------|
| Full-screen overlay | Covers entire screen with centered nav links | ✓ |
| Slide-in drawer from right | Slides in from right, page visible behind dimmed overlay | |
| Dropdown panel | Drops down below header as a panel | |

**User's choice:** Full-screen overlay
**Notes:** Recommended option selected

### Icon animation
| Option | Description | Selected |
|--------|-------------|----------|
| Morph to X | Three lines smoothly animate into X | ✓ |
| Simple swap | Instant icon swap, no animation | |
| You decide | Claude picks | |

**User's choice:** Morph to X
**Notes:** Recommended option selected

---

## Screenshot Gallery

### Layout
| Option | Description | Selected |
|--------|-------------|----------|
| Horizontal carousel/slider | Swipeable row of device mockups with arrows/dots | ✓ |
| Static grid | All screenshots visible at once in responsive grid | |
| Featured + thumbnails | One large mockup with smaller thumbnails below | |

**User's choice:** Horizontal carousel/slider
**Notes:** Recommended option selected

### Mockup reuse
| Option | Description | Selected |
|--------|-------------|----------|
| Yes, reuse PhoneMockup | Same phone frame style as hero, consistent visual language | ✓ |
| New lighter frame | Simpler/thinner frame for gallery context | |
| You decide | Claude picks | |

**User's choice:** Yes, reuse PhoneMockup
**Notes:** Recommended option selected

### Placeholder
| Option | Description | Selected |
|--------|-------------|----------|
| Labeled wireframe screens | Wireframe placeholders with labels like "Weekly Planner" | ✓ |
| Blurred/abstract previews | Colorful blurred shapes suggesting app screens | |
| Hide section until ready | Don't show section until real screenshots added | |

**User's choice:** Labeled wireframe screens
**Notes:** Recommended option selected

---

## FAQ Accordion

### Expand mode
| Option | Description | Selected |
|--------|-------------|----------|
| One at a time | Opening one closes previous, keeps section compact | ✓ |
| Multiple open | Any number can be open simultaneously | |

**User's choice:** One at a time
**Notes:** Recommended option selected

### Icon style
| Option | Description | Selected |
|--------|-------------|----------|
| Plus/minus (+/-) | Plus when closed, minus when open | ✓ |
| Chevron (v/^) | Down chevron closed, up when open | |
| You decide | Claude picks | |

**User's choice:** Plus/minus (+/-)
**Notes:** Recommended option selected

### Separation
| Option | Description | Selected |
|--------|-------------|----------|
| Divider lines between items | Subtle horizontal lines between FAQ items | ✓ |
| Card-style items | Each FAQ in its own Card with shadow | |
| Spacing only | Just vertical gap, no lines or borders | |

**User's choice:** Divider lines between items
**Notes:** Recommended option selected

---

## Claude's Discretion

- Carousel implementation approach (CSS scroll-snap, custom JS, or lightweight library)
- Exact transition timings and easing curves
- Scroll offset for anchor link navigation
- PhoneMockup size scaling for gallery vs hero
- Wireframe placeholder visual details

## Deferred Ideas

None — discussion stayed within phase scope
