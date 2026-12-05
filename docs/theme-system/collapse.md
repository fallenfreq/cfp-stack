---
kind: spec
for: [theme, component, content, maintainers]
---

# Container-responsive collapse

A layout stacks its items, and an element hides or shows, by the width of a box around it, not
the screen's. In CSS this is a container query (`@container`): it queries the width of the
nearest container around the element, a box marked to be queried, where a media query queries
the screen. This page gives the classes that do it and which box each one queries.

The widths (xs, sm, md) are the site's: one set, the same under every theme. They share one unit,
any unit, so they can be put in order (640px and 40rem can't be, before the page knows its font
size); a width in another unit is refused where it's saved.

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

**Which box is the container.** A container query never queries the box it styles, so an
element queries the nearest container around it. A container's width can't come from its content (CSS calls
this size containment), so the system makes only these boxes containers:

- **A layout around it**: a layout holding a collapsing element becomes a container. So a block
  that collapses queries the nearest layout around it, whether it's a layout block (Columns) or
  classes typed on an element. A layout in a column of a split, Columns or a grid, with no
  other layout between, queries the whole layout around it: Columns in a split's narrow side stack
  only when the whole split is narrow. To stack by the column's width, put it in an `sl-stack` in
  that column. In an inset with no layout between, a layout queries a width that takes in the
  inset's margins, so it stacks late by their width. That's late by only two margins, and
  Columns in a band are common, so it's allowed.
- **The document** (the editor and published pages) is always a container, so a layout at the
  top of a page queries the page.
- **A layout that bleeds out of a document** (a top-level block set to bleed in an inset) is
  wider than the document, so it queries the box it bleeds into instead. A block that bleeds
  becomes a container when it holds a collapsing element, so what's inside queries it.

**Nothing else is a container.** Chrome boxes (`sf-depth-*`, such as a card or a toolbar)
aren't: one sized by its content would be 0 wide. A component with width rules of its own
follows the component rules (component-blocks.md).

**Container query units** (`cqw`, `cqi`) are sized by the nearest container, which the system
places, so what they're sized by changes with where the block sits.

**Nothing sized by its content is a container** (in a document). A container there would be 0
wide. These boxes are table cells, a cluster's items, a cover's items, anything in a layout
aligned sideways (`sl-align-x-*`), and the first column of a split with no column widths set.
None of them becomes a container; what they hold queries the next container out. Only these boxes
are known: one made by a block's own style or a component's CSS (a flex row, `fit-content`)
isn't, so a layout in it that holds a collapsing block is 0 wide. App screens don't have this
rule, as their popovers and menus sit inside rows; a component there keeps collapsing content
out of such boxes itself. The one case they do have is a menu that is a popover's scroll
area's own child (the next rule).

**A popover is in the top layer**, outside the page's layout. What's inside one doesn't turn
the layouts around it into containers, so a toolbar holding a closed panel keeps its width. A
popover holds its content in a scroll area (`sl-scroll-y`), so a box taller than the screen
scrolls as any scroll area does (scroll-areas.md). Inside it, layouts become containers as
usual, so a panel with a width of its own lays out its content by that width. The exception is
a menu that is the scroll area's own child: a menu is as wide as its items, so it is never a
container, and what it holds queries the next container out. A menu that should
be a container of its own width goes in a box in the popover, with the width on either: no
longer the scroll area's own child, the menu is a container like any layout.

**A placed box aligned sideways is never a container** (`sl-over` with `sl-align-x-*`): it's as
wide as its content, so it would be 0 wide. One held to both sides follows the usual rules.

**In a document, hide and show query the page.** "Hide below md" means the page is narrower than
md, wherever the element sits: the query names the document's container, so the layouts around
it don't become containers for it. On app screens they query the nearest layout around them; with
none, the element always shows.

**A hidden block leaves nothing behind.** It keeps its place in the page, but block spacing,
divide lines and a theme's "after another block" count only the blocks shown at this width, so
hiding a box's first or last block leaves no space or line at that edge. A long unbroken run of
side-by-side blocks that each hide or show (hundreds, such as a desktop and a mobile version of
every paragraph) is slow to restyle. Blocks that hide together go in one box, and the box hides:
that costs nothing.
