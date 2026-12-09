---
kind: spec
for: [theme, component, content, maintainers]
---

# Scrolling and pinned bars

This page covers the classes for a [scroll area](../../glossary.md#scroll-area), a box whose content
scrolls inside it, and for an element [pinned](../../glossary.md#pinned) to its edge while content
scrolls under it; then what a component sets and what a [theme](../../glossary.md#theme) styles.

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
scrolling replaces wrapping and squeezing. On `sl-scroll-x`, a swipe that reaches the end stops
there rather than scrolling the page. `sl-squeeze` on an `sl-cluster` keeps its items on one line
too, narrowing them to fit: text in them wraps, while icons and controls keep their size (an icon
beside a sentence, a menu's row). So a cluster too wide for its box wraps its items (the default),
scrolls or squeezes.

**Component author:** use `sl-scroll-x` / `sl-scroll-y` instead of writing overflow CSS, and set
`sf-is-overflow-*` on the same element for each side with content hidden past it
(how-its-built.md, "Scroll areas"). Use `sl-pin-*` instead of writing sticky CSS; add
`sf-boundary-*` if the [pinned](../../glossary.md#pinned) element should be set apart from the
content under it. Nothing else: no classes for how hidden content is shown.

Wrap the [scroll area](../../glossary.md#scroll-area) in an `sl-scroll-frame` when its edges should
show more than the [theme](../../glossary.md#theme) draws on the scroll area itself: the theme's
signs of more content, or your own controls (a carousel's arrows) positioned on the frame. A look
on the scroll area (a fade drawn as a mask, say) applies to everything inside it too; the frame is
outside it, so what's drawn on the frame is untouched. The frame is optional; a scroll area
without one gets only what the theme does to it directly.

**Theme author:** four situations to style:

- _A [scroll area](../../glossary.md#scroll-area) has hidden content on a side_:
  `sf-is-overflow-*`.
- _Content is passing under a [pinned](../../glossary.md#pinned) element_: `sl-pin-*` inside
  `sf-is-overflow-*` on the same side.
- _An edge holds a pinned element_: `sf-is-overflow-*:has(.sl-pin-*)`. A
  [theme](../../glossary.md#theme) that fades edges should drop the fade there, or it covers the
  pinned element.
- _A framed scroll area has hidden content on a side_: `sl-scroll-frame:has(> .sf-is-overflow-*)`,
  drawn with the frame's own `::before` / `::after`.

**Keep the box and the scroll area apart.** `sf-depth-*` styles a box as a
[surface](../../glossary.md#surface), such as a card; `sl-scroll-*` and `sf-is-overflow-*` style the
content scrolling inside a box. Put them on separate elements: the card outside, the
[scroll area](../../glossary.md#scroll-area) inside. On one element, whatever the
[theme](../../glossary.md#theme) does to scrolling content also lands on the box itself, and the
component can't know what that is.

**Layout guarantee:** an edge of a [scroll area](../../glossary.md#scroll-area) that holds a
[pinned](../../glossary.md#pinned) element has no padding: `sl-scroll-x`'s left or right edge,
`sl-scroll-y`'s top or bottom edge. A pinned element sits right against that edge; padding there
would leave a strip where content scrolls past beside it. Other edges keep their padding.

**Caveat — nested scroll areas.** A selector for an element inside another (`.a .b`) and `:has()`
match at any depth, so nested [scroll areas](../../glossary.md#scroll-area) affect each other: an
inner area's [pinned](../../glossary.md#pinned) elements can pick up the outer area's treatment, and
the outer area can lose what the [theme](../../glossary.md#theme) draws at an edge (a fade, say) and
its padding there because of a pinned element in the inner one. Rare, and never worse than that.
Theme authors can't scope it away.
