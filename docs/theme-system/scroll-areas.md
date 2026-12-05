---
kind: spec
for: [theme, component, content, maintainers]
---

# Scroll areas and pinned elements

This page gives the classes for a scroll area, a box whose content scrolls inside it, and for an
element pinned to its edge while content scrolls under it; then what a component sets and what a
theme styles.

<!-- begin class list: sl-scroll-x sl-scroll-y sl-squeeze sl-scroll-frame sl-pin-top sl-pin-right sl-pin-bottom sl-pin-left -->

```text
sl-scroll-x       A scroll area: content wider than it scrolls sideways
                  e.g. a row of chips too long for the screen
sl-scroll-y       A scroll area: content taller than it scrolls up and down
                  e.g. a long menu
sl-squeeze        Keeps a cluster's items on one line by narrowing them: text wraps, icons and
                  controls keep their size
                  e.g. a menu row
sl-scroll-frame   A box round one scroll area whose edges can hold things outside the scrolling part
                  e.g. signs of more content, a carousel's arrows
sl-pin-top        Stays at its scroll area's top edge while content scrolls under it
                  e.g. a table's header row
sl-pin-right      Stays at its scroll area's right edge while content scrolls under it
sl-pin-bottom     Stays at its scroll area's bottom edge while content scrolls under it
                  e.g. a footer bar
sl-pin-left       Stays at its scroll area's left edge while content scrolls under it
```

<!-- end class list -->

`sl-scroll-x` on an `sl-cluster` keeps it to one line and its items at their natural width:
scrolling replaces wrapping and squeezing. A swipe that reaches the end stops there rather than
scrolling the page. `sl-squeeze` on an `sl-cluster` keeps its items on one line too, narrowing
them to fit: words in them wrap, while icons and controls keep their size (an icon beside a
sentence, a menu's row). So a cluster too wide for its box wraps its items (the default), scrolls
or squeezes.

**Component author:** use `sl-scroll-x` / `sl-scroll-y` instead of writing overflow CSS, and set
`sf-is-overflow-*` on the same element for each side with content hidden past it
(how-its-built.md, "Scroll areas"). Use `sl-pin-*` instead of writing sticky CSS; add
`sf-boundary-*` if the pinned element has a separator. Nothing else — no classes for how hidden
content is shown.

Wrap the scroll area in `sl-scroll-frame` when its edges should be able to show more than the
theme draws on the scroll area itself — the theme's indicators, or your own edge controls
positioned on the frame. A look on the scroll area (a fade drawn as a mask, say) covers anything
drawn inside it; the frame is outside it. The frame is optional; an unframed scroll area gets
only what the theme does to it directly.

**Theme author:** four situations to style:

- _A scroll area has hidden content on a side_ — `sf-is-overflow-*`.
- _Content is passing under a pinned element_ — `sl-pin-*` inside `sf-is-overflow-*` on the same
  side.
- _An edge holds a pinned element_ — `sf-is-overflow-*:has(.sl-pin-*)`. A theme that fades edges
  should drop the fade there, or it covers the pinned element.
- _A framed scroll area has hidden content on a side_ — `sl-scroll-frame:has(> .sf-is-overflow-*)`,
  drawn with the frame's own `::before` / `::after`.

**Keep the box and the scroll area apart.** Chrome (`sf-depth-*`) styles a box; `sl-scroll-*` +
`sf-is-overflow-*` style the content scrolling inside one. Put them on separate elements — card
outside, scroll area inside. On one element, whatever the theme does to scrolling content also
lands on the box itself, and the component cannot know what that is.

**Layout guarantee:** an edge of `sl-scroll-*` that holds a pinned element has no padding. Pinned
means flush to that edge — padding there would leave a strip where content scrolls past beside
the pinned element. Other edges keep their padding.

**Caveat — nested scroll areas.** "Inside" and `:has()` look at any depth, so a scroll area
nested inside another reacts to the outer area's state too: its pinned elements can pick up the
outer area's treatment, and the outer area can drop an edge fade (and edge padding) because of a
pinned element that belongs to the inner one. Rare, and only ever a stray shadow or a missing
fade. Theme authors cannot scope it away.
