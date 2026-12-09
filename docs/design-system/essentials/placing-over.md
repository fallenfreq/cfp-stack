---
kind: spec
for: [theme, component, content, maintainers]
---

# Placing a box over another

`sl-over` makes a [placed box](../../glossary.md#placed-box): one set over the box it's in,
[out of the flow](../../glossary.md#out-of-flow). Where it sits is layout, which the
[theme](../../glossary.md#theme) doesn't control. The align classes (`sl-align-x-*`,
`sl-align-y-*`) say where, and in a direction with no align class it fills the box: with none it
covers the box, `sl-align-y-end` alone makes it a bar along the box's bottom, and one of each,
such as `sl-align-x-end` and `sl-align-y-start`, puts it in a corner.

<!-- begin class list: sl-over -->

```text
sl-over   Sits over the box it's in, out of the flow; alone it covers the box
          e.g. a badge on a card's corner, a caption over a picture
```

<!-- end class list -->

- It sits against the box it's in: the [fixed CSS](../../glossary.md#fixed-css) gives that box
  `position: relative` in the lowest [cascade layer](../../glossary.md#cascade-layer), so any rule
  that positions the box otherwise wins. A popover or dialog keeps its own position, which the
  browser sets. A placed box isn't spaced or counted as a [block](../../glossary.md#block).
- It's drawn over the boxes around it, so a [badge](../../glossary.md#badge)'s
  [overhang](../../glossary.md#overhang) shows whole even where the next box touches it (a list with
  no gap). It's drawn under a [pinned](../../glossary.md#pinned) element (`sl-pin-*`), which is
  drawn over everything that scrolls under it.
- A badge or [counter](../../glossary.md#counter) goes in a plain box with what it's on:
  `<div><layout-card>…</layout-card><div class="sf-badge sl-over sl-align-x-end sl-align-y-start sf-is-overlay"></div></div>`.
  As a [direct child](../../glossary.md#direct-child) of a
  [component block](../../glossary.md#component-block) it sits on the wrong box, as the block keeps
  its blocks in a box of its own, or gives that box
  [`display: contents`](../../glossary.md#display-contents) so they're laid out as an outer box's.
  It's flagged as a [problem](../../glossary.md#problem) rather than handled in code.
- `sl-pin-*`, `sl-bleed`, `sl-center` and `sl-row` place a box too, so with `sl-over` on the same
  box one loses: put that class on a box around or inside it.
- It wears `sf-is-overlay`, so the theme can draw it as floating. Only a floating badge or counter
  lets clicks through to what's under it.
- The theme draws it, and sets a floating badge's or counter's overhang (as a margin on it), as
  that goes with its size; where it sits is up to whoever places it.
- To move a placed box from where its align classes put it, use `translate`: it adds to the
  theme's margin and to the placing, in any position, centred too. A margin a component gives it
  loses to the theme's, as the theme's layers come after a component's.
- Nothing keeps room round a box for an overhang. A badge or counter comes and goes, so room made
  only while it shows would move what's beside it, and room kept always would space boxes for one
  they mostly don't have. Where a box cuts the overhang off (a
  [scroll area](../../glossary.md#scroll-area), the top of the screen), give it room there or put it
  somewhere else.
- Limits: write a badge or counter after an [overlay](../../glossary.md#overlay) in the same box, as
  placed boxes in one box are drawn in the order written. A box that clips cuts off the overhang.
  An overlay stops clicks on what's under it. A picture placed with `sl-over` keeps its own size
  rather than covering the box, so it suits a corner. `translate` sideways isn't mirrored in
  right-to-left text.
