---
kind: spec
for: [theme, component, content, maintainers]
---

# Placing a box over another

A [placed box](../../glossary.md#placed-box) sits over the box it's in, such as a
[badge](../../glossary.md#badge) on a card's corner or a caption over a picture. It's
[out of the flow](../../glossary.md#out-of-flow): it pushes nothing aside, and it isn't spaced or
counted as a [block](../../glossary.md#block). `sl-over` makes one.

Where it sits is layout, so the [theme](../../glossary.md#theme) can't change it (layout.md, "Theme
contract"). The align classes say where: `sl-align-x-*` sideways, `sl-align-y-*` up and down. In a
direction with no align class, the placed box stretches across the box it's in:

- With no align class, it covers the box.
- With `sl-align-y-end` alone, it's a bar along the box's bottom.
- With one of each, such as `sl-align-x-end` and `sl-align-y-start`, it sits in a corner.

Aligned in a direction, it takes its content's size in that direction, and a centre class
(`sl-align-x-center`, `sl-align-y-center`) centres it. A picture placed with `sl-over` keeps its own
size rather than covering the box, so it suits a corner.

<!-- begin class list: sl-over -->

```text
sl-over   Sits over the box it's in, out of the flow; alone it covers the box
          e.g. a badge on a card's corner, a caption over a picture
```

<!-- end class list -->

**A badge or counter on a box.** Put the [badge](../../glossary.md#badge) or
[counter](../../glossary.md#counter) in a plain box together with what it's on:
`<div><layout-card>…</layout-card><div class="sf-badge sl-over sl-align-x-end sl-align-y-start sf-is-overlay"></div></div>`.

Don't put it inside a [component block](../../glossary.md#component-block) such as the card, as one
of its blocks: it wouldn't sit over the card, but over a box inside it or one further out. This
isn't made to work: it's flagged as a [problem](../../glossary.md#problem).

**Other classes that place a box.** `sl-pin-*`, `sl-bleed`, `sl-center` and `sl-row` place a box
too, so with `sl-over` on the same box one of them loses. Put that class on a box around or inside
the [placed box](../../glossary.md#placed-box). It's flagged as a
[problem](../../glossary.md#problem).

**Floating.** Every [placed box](../../glossary.md#placed-box) wears `sf-is-overlay` too, a caption
over a picture as much as a [badge](../../glossary.md#badge), as it floats over other content;
without it, the editor suggests adding it (a [suggestion](../../glossary.md#suggestion)). It says
only that the box floats, not a shape such as a chip's: how a floating caption or badge is drawn is
the [theme](../../glossary.md#theme)'s (context-and-states.md, "Context classes"). Only a
floating badge or [counter](../../glossary.md#counter) lets clicks through to what's under it. Any
other placed box, such as a caption covering a picture, stops clicks on what it covers.

**What's drawn on top.** A [placed box](../../glossary.md#placed-box) is drawn over the boxes around
it, so a [badge](../../glossary.md#badge)'s [overhang](../../glossary.md#overhang) shows whole even
where the next box touches it (a list with no gap). It's drawn under a
[pinned](../../glossary.md#pinned) element (`sl-pin-*`), which is drawn over everything that scrolls
under it. Placed boxes in one box are drawn in the order written, so write a badge or
[counter](../../glossary.md#counter) after an [overlay](../../glossary.md#overlay) in the same box.

**Room for the overhang.** Nothing keeps room round a box for a [badge](../../glossary.md#badge)'s
[overhang](../../glossary.md#overhang). A badge or [counter](../../glossary.md#counter) comes and
goes, so room made only while it shows would move what's beside it, and room kept always would space
boxes for one they mostly don't have. A box that clips its content cuts the overhang off. Where
that happens (a [scroll area](../../glossary.md#scroll-area), the top of the screen), give it room
there or put it somewhere else.

## For theme and component authors

**The box it's placed on.** A [placed box](../../glossary.md#placed-box) sits against the box it's
in: the [fixed CSS](../../glossary.md#fixed-css) gives that box `position: relative` in the lowest
[cascade layer](../../glossary.md#cascade-layer), so any rule that positions the box otherwise wins.
A popover or dialog keeps its own position, which the browser sets.

**A placed box in a component block.** A [component block](../../glossary.md#component-block) is two
boxes (docs/design-system/components/README.md, "A component block's two boxes"). A
[placed box](../../glossary.md#placed-box) that a content author puts in it as one of its
[blocks](../../glossary.md#block) lands in the content box, so it sits over that box rather than
the block; where the content box has [`display: contents`](../../glossary.md#display-contents), it
sits over a box further out. The [problem](../../glossary.md#problem) flagged is only for such a
block. Component authors: in your component's own markup, a placed box that's a
[direct child](../../glossary.md#direct-child) of your root sits over your root, as on any box.

**Theme authors:** your [theme](../../glossary.md#theme) draws a
[placed box](../../glossary.md#placed-box). It also sets a floating
[badge](../../glossary.md#badge)'s or [counter](../../glossary.md#counter)'s
[overhang](../../glossary.md#overhang), as a margin on it, since the overhang goes with the badge's
size. Where the placed box sits isn't the theme's: it's up to whoever places it.

**Component authors:** to move a [placed box](../../glossary.md#placed-box) from where its align
classes put it, use `translate`. It adds to the [theme](../../glossary.md#theme)'s margin and to the
placing, wherever the box is placed, centred too. Sideways, it isn't mirrored in right-to-left
text. A margin you give a placed box loses to the theme's, as the theme's layers come after a
component's (cascade-layers.md).
