---
kind: spec
for: [theme, component, content, maintainers]
---

# Scroll areas and pinned elements

```text
sl-scroll-x    horizontal scroll area
sl-scroll-y    vertical scroll area
sl-pin-top     stays at the top edge of its scroll area while content scrolls under it
sl-pin-right   …right edge
sl-pin-bottom  …bottom edge
sl-pin-left    …left edge
sl-scroll-frame  box around one scroll area; its edges can carry overlays outside the clip
```

**Component author:** use `sl-scroll-x` / `sl-scroll-y` instead of writing overflow CSS,
and bind the `useScrollOverflow` composable's state as `sf-is-overflow-*` on the same
element. Use `sl-pin-*` instead of writing sticky CSS; add `sf-boundary-*` if the pinned
element has a separator. Nothing else — no classes for how hidden content is shown.
`sl-scroll-x` on an `sl-cluster` keeps it to one line and its items at their natural
width: scrolling replaces wrapping and squeezing. A swipe that reaches the end stops there
rather than scrolling the page. `sl-squeeze` on an `sl-cluster` keeps its items on one line too,
narrowing them to fit: words in them wrap, while icons and controls keep their size (an icon
beside a sentence, a menu's row). So a cluster too wide for its box wraps its items (the
default), scrolls or squeezes (owner, 2026-11-29).

Wrap the scroll area in `sl-scroll-frame` when its edges should be able to show more than
the fade — the theme's indicators, or your own edge controls positioned on the frame. The
frame is optional; an unframed scroll area gets only what the theme does to it directly.

**Theme author:** four situations to style:

- _A scroll area has hidden content on a side_ — `sf-is-overflow-*` (default: edge fade).
- _Content is passing under a pinned element_ — `sl-pin-*` inside `sf-is-overflow-*` on
  the same side (default: opaque surface + shadow cast onto the content).
- _An edge holds a pinned element_ — `sf-is-overflow-*:has(.sl-pin-*)`. A theme that fades
  edges should drop the fade there, or it covers the pinned element.
- _A framed scroll area has hidden content on a side_ —
  `sl-scroll-frame:has(> .sf-is-overflow-*)`, drawn with the frame's own `::before` /
  `::after` (default: an arrow on that edge, dropped where the edge holds a pinned
  element). The fade is a mask on the scroll area, so anything drawn inside it fades too.

**Keep the box and the scroll area apart.** Chrome (`sf-depth-*`) styles a box;
`sl-scroll-*` + `sf-is-overflow-*` style the content scrolling inside one. Put them on
separate elements — card outside, scroll area inside. On one element, whatever the theme
does to scrolling content also lands on the box itself, and the component cannot know
what that is.

**Layout guarantee:** an edge of `sl-scroll-*` that holds a pinned element has no padding.
Pinned means flush to that edge — padding there would leave a strip where content scrolls
past beside the pinned element. Other edges keep their padding.

**Caveat — nested scroll areas.** "Inside" and `:has()` look at any depth, so a scroll
area nested inside another reacts to the outer area's state too: its pinned elements can
pick up the outer area's treatment, and the outer area can drop an edge fade (and edge
padding) because of a pinned element that belongs to the inner one. Rare, and only ever a stray shadow or a
missing fade. Theme authors cannot scope it away.
