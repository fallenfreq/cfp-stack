---
kind: spec
for: [theme, component, content, maintainers]
---

# Container-responsive collapse

Collapse responds to the space around a layout, not the screen width.

<!-- begin class list: sl-collapse-xs sl-collapse-sm sl-collapse-md -->

```text
sl-collapse-xs   Stacks its items into one column when the space around it is at or below the xs
                 width
sl-collapse-sm   Stacks its items into one column when the space around it is at or below the sm
                 width
sl-collapse-md   Stacks its items into one column when the space around it is at or below the md
                 width
```

<!-- end class list -->

The same widths swap what shows. `sl-hide-below-*` hides an element at or below the width;
`sl-show-below-*` shows it only then. Pair them to put a menu button in place of a row of
links.

<!-- begin class list: sl-hide-below-xs sl-hide-below-sm sl-hide-below-md sl-show-below-xs sl-show-below-sm sl-show-below-md -->

```text
sl-hide-below-xs   Hidden when the space around it is at or below the xs width
                   e.g. a row of links that a menu button replaces
sl-hide-below-sm   Hidden when the space around it is at or below the sm width
sl-hide-below-md   Hidden when the space around it is at or below the md width
sl-show-below-xs   Shown only when the space around it is at or below the xs width
                   e.g. the menu button that replaces a row of links
sl-show-below-sm   Shown only when the space around it is at or below the sm width
sl-show-below-md   Shown only when the space around it is at or below the md width
```

<!-- end class list -->

**What is measured.** A box can't measure itself, so it measures the nearest width container
around it. A width container takes no width from its content, so only these boxes become one:

- **A layout around it**: a layout holding a collapsing element becomes a width container.
  So a block that collapses measures the nearest layout around it, whether it's a layout
  block (Columns) or classes typed on an element. A layout straight in a column of a split,
  Columns or a grid measures the whole layout around it: Columns in a split's narrow side stack
  only when the whole split is narrow. To stack by the column's width, put it in an `sl-stack` in
  that column. Straight in an inset, a layout measures the inset's margins too, so it stacks late
  by their width. That's late by only two margins, and Columns in a band are common, so it's
  allowed.
- **The document** (the editor and published pages) is always a width container, so a layout
  at the top of a page measures the page.
- **A layout that bleeds out of a document** (a top-level block set to bleed in an inset) is
  wider than the document, so it measures the box it bleeds into instead. A block that bleeds
  becomes a width container when it holds a collapsing element, so what's inside measures it.

**Container units** (`cqw`, `cqi`) measure the nearest width container, which the system places,
so what they measure changes with where the block sits.

**Nothing in a spot sized by its content measures** (in a document). A width container there
would be 0 wide. These spots are table cells, a cluster's items, a cover's items, anything in
a layout aligned sideways (`sl-align-x-*`), and the first column of a split with no column
widths set. Nothing in them becomes a width container; what they hold measures the next box
out. Only these spots are known: one made by a block's own style or a component's CSS (a flex
row, `fit-content`) isn't, so a layout in it that holds a collapsing block is 0 wide. App
screens leave this out because their popovers and menus sit inside rows, so a
component there keeps collapsing content out of such spots; the one they know is a menu straight
in a popover (below).

**A popover is laid out on its own.** What's inside one doesn't make the layouts around it
measure, so a toolbar holding a closed panel keeps its width. A popover holds its content in a
scroll area (`sl-scroll-y`), so a box taller than the screen scrolls with the theme's fade
(owner, 2026-11-29). Inside it, layouts measure as usual, except a menu straight in that scroll
area: a menu is as wide as its items, so it never measures, and what it holds measures the next
box out (the editor's "⋮" shows Code view by its bar's width). Anything else there measures as
usual: the block settings panel, with a width of its own, puts its names above their fields by
that width. A menu that should measure a width of its own goes in a box in the popover, with the
width on either: no longer straight in the scroll area, the menu measures like any layout
(owner, 2026-11-22).

**A placed box aligned sideways never measures** (`sl-over` with `sl-align-x-*`): it's as wide
as its content, so it would be 0 wide. One held to both sides measures as usual.

**In a document, hide and show measure the page.** "Hide below md" means the page is
narrower than md, wherever the element sits, so the layouts around it don't become width
containers for it. On app screens they measure the nearest layout around them; with none, the
element always shows.

**A hidden block leaves nothing behind.** It keeps its place in the page, but block spacing and
divide lines count only the blocks shown at this width, so hiding a box's first or last block
leaves no space or line at that edge. The widths split a box's width into bands, each listing
the classes hidden in it (`widthBands` in `slLayout.ts`); hiding, block spacing and a theme's
"after another block" are all written once per band from that one list, so they agree. The
bands need the widths in order, so all the widths are in one unit (any unit); a width in
another is refused where it's saved. Each block looks back past hide/show blocks for a shown
one, so a long unbroken run of side-by-side blocks that each hide or show (hundreds, such as a
desktop and a mobile version of every paragraph) is slow to restyle. Blocks that hide together
go in one box, and the box hides: that costs nothing.

**Nothing else is a width container.** Chrome boxes (a card, a toolbar) aren't: one sized by
its content would be 0 wide. A component with width rules of its own follows the component rules (component-blocks.md).
