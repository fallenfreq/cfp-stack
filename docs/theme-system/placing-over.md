---
kind: spec
for: [theme, component, content, maintainers]
---

# Placing a box over another

`sl-over` puts a box over the box it's in, out of the flow. Placing is layout, not the theme's
(owner, 2026-11-22). The align words say where, and a side with no word is filled: alone it
covers the box, `sl-align-y-end` alone is a bar along its foot, and both words put it on a
corner.

<!-- begin class list: sl-over -->

```text
sl-over   Sits over the box it's in, out of the flow; alone it covers the box
          e.g. a mark on a card's corner, a caption over a picture
```

<!-- end class list -->

- It sits against the box it's in. The fixed CSS positions that box in the lowest layer, so any
  rule that positions it wins; not a popover or dialog, which the browser places itself. It
  isn't spaced or counted as a block.
- It's drawn over the boxes around it, so a mark's poke-out shows whole in a list with no gap,
  and under a pinned edge (`sl-pin-*`), which is drawn over all that scrolls under it.
- A mark goes in a plain box with what it marks, as `SfBadge` does:
  `<div><layout-card>…</layout-card><div class="sf-badge sl-over sl-align-x-end sl-align-y-start sf-is-overlay"></div></div>`.
  Straight in a component block it sits on the wrong box, as the block keeps its blocks in a box
  of its own or lets them step aside to one further out; it gets a warning instead of code that
  handles it.
- `sl-pin-*`, `sl-bleed`, `sl-center` and `sl-row` place a box too, so with `sl-over` one loses:
  put that class on a box around or inside it.
- It wears `sf-is-overlay`, so the theme can draw it as floating. Only a floating mark or count
  lets clicks through.
- The theme draws it, and sets how far a floating mark pokes out (a margin on the mark), as that
  goes with the mark's size; where it sits is whoever places it (owner, 2026-11-27).
- To move a placed mark from where its words put it, use `translate`: it adds to the theme's
  margin and the placing, at any spot, centred too. A margin of your own loses to the theme's,
  whose layers come after a component's.
- Nothing keeps room round a box for a poke-out. A mark comes and goes, so room made only while
  it shows would move what's beside it, and room kept always would space boxes for a mark they
  mostly don't have (owner, 2026-11-27).
  Where a box cuts it off (a scroll area, the top of the screen), give the mark room there or
  put it somewhere else.
- Limits: write a mark after a layer in the same box, as two are drawn in the order written. A
  box that clips cuts off the poke-out. A layer stops clicks on what's under it. A picture
  keeps its own size, so it suits a corner. `translate` sideways isn't turned round in
  right-to-left text.
