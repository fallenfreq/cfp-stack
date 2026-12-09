---
kind: spec
for: [theme, component, content, maintainers]
---

# Responsive layouts

A layout [collapses](../../glossary.md#collapse), stacking its items into one column, and an element
hides or shows, by the width of a box around it, not the screen's. In CSS this is a
[container query](../../glossary.md#container-query) (`@container`): it queries the width of the
nearest [container](../../glossary.md#container) around the element, a box marked to be queried,
where a media query queries the screen. This page gives the classes that do it and which box each
one queries.

The [breakpoints](../../glossary.md#breakpoint) (xs, sm, md) are the site's: one set, the same under
every [theme](../../glossary.md#theme). They're all written in one unit, whichever it is, so they
can be put in order (640px and 40rem can't be, before the page knows its font size); a breakpoint in
another unit is refused where it's saved.

<!-- begin class list: sl-collapse-xs sl-collapse-sm sl-collapse-md -->

```text
sl-collapse-xs   Stacks its items into one column when the space around it is at or below the xs
                 breakpoint
sl-collapse-sm   Stacks its items into one column when the space around it is at or below the sm
                 breakpoint
sl-collapse-md   Stacks its items into one column when the space around it is at or below the md
                 breakpoint
```

<!-- end class list -->

The same breakpoints swap what shows. `sl-hide-below-*` hides an element at or below the
breakpoint; `sl-show-below-*` shows it only then. Pair them to put a menu button in place of a row
of links.

<!-- begin class list: sl-hide-below-xs sl-hide-below-sm sl-hide-below-md sl-show-below-xs sl-show-below-sm sl-show-below-md -->

```text
sl-hide-below-xs   Hidden when the space around it is at or below the xs breakpoint
                   e.g. a row of links that a menu button replaces
sl-hide-below-sm   Hidden when the space around it is at or below the sm breakpoint
sl-hide-below-md   Hidden when the space around it is at or below the md breakpoint
sl-show-below-xs   Shown only when the space around it is at or below the xs breakpoint
                   e.g. the menu button that replaces a row of links
sl-show-below-sm   Shown only when the space around it is at or below the sm breakpoint
sl-show-below-md   Shown only when the space around it is at or below the md breakpoint
```

<!-- end class list -->

**Which box is the container.** A [container query](../../glossary.md#container-query) never
queries the box it styles, so an element queries the nearest
[container](../../glossary.md#container) around it. A container's width can't come from its content
(CSS calls this size containment), so the system makes only a few boxes containers. These
layouts become one when they hold a [collapsing](../../glossary.md#collapse) element:

<!-- begin name list: COLLAPSE_HOSTS -->

`sl-stack`, `sl-cluster`, `sl-columns`, `sl-split`, `sl-center`, `sl-inset`, `sl-grid`

<!-- end name list -->

So the container an element queries is one of these:

- **A layout around it**: a [block](../../glossary.md#block) that
  [collapses](../../glossary.md#collapse) queries the nearest of these layouts around it, whether
  it's a layout block (Columns) or classes written on an element. A layout in a column of a split,
  Columns or a grid, with none of these layouts between, queries the whole layout around it:
  Columns in a split's narrow side stack only when the whole split is narrow. To stack by the
  column's width, put it in an `sl-stack` in that column. In an [inset](../../glossary.md#inset)
  with none of these layouts between, a layout queries a width that takes in the inset's margins, so
  it stacks late, by their width. That's late by only two margins, and Columns in a
  [full-bleed box](../../glossary.md#full-bleed-box) are common, so it's allowed.
- **The document**, the box a page's [blocks](../../glossary.md#block) sit in (in the editor and on
  published pages), is always a [container](../../glossary.md#container), so a layout at the top of
  a page queries the page.
- **A layout that bleeds out of a document** (a top-level [block](../../glossary.md#block) set to
  [bleed](../../glossary.md#bleed) in an [inset](../../glossary.md#inset)) is wider than the
  document, so it queries the box it bleeds into instead. A block that bleeds becomes a
  [container](../../glossary.md#container) when it holds a [collapsing](../../glossary.md#collapse)
  element, so what's inside queries it.

**Nothing else is a container.** Being a [surface](../../glossary.md#surface) (`sf-depth-*`, such as
a card or a toolbar) doesn't make a box a [container](../../glossary.md#container): a surface sized
by its content would be 0 wide. A component with width rules of its own follows the component
rules (docs/design-system/components/README.md, "Writing a component block").

**Container query units** (`cqw`, `cqi`) are sized by the nearest
[container](../../glossary.md#container), and the system decides which boxes are containers, so the
box they're sized by changes with where the [block](../../glossary.md#block) sits.

**Nothing sized by its content is a container** (in a document). A
[container](../../glossary.md#container) there would be 0 wide. The system knows these boxes are
sized by their content: table cells, a cluster's items, a cover's items, anything in a layout
aligned sideways (`sl-align-x-*`), and the first column of a split with no column widths set. None
of them becomes a container; what they hold queries the next container out. It knows no others:
in a box sized by its content through a [block](../../glossary.md#block)'s
[inline style](../../glossary.md#inline-style) or a component's CSS (a flex row, `fit-content`), a
layout that can be a container and holds a [collapsing](../../glossary.md#collapse) block still
becomes one, so it is 0 wide. The app's own screens don't have this rule, as their popovers and
menus sit inside rows; a component there keeps collapsing content out of such boxes itself. The
one case they do have is a menu that is a [direct child](../../glossary.md#direct-child) of a
popover's [scroll area](../../glossary.md#scroll-area) (the next rule).

**A popover is in the top layer**, outside the page's layout. What's inside one doesn't make the
layouts around the popover [containers](../../glossary.md#container), so a toolbar holding a closed
panel keeps its width. A popover holds its content in a [scroll area](../../glossary.md#scroll-area)
(`sl-scroll-y`), so a box taller than the screen scrolls as any scroll area does
(scroll-areas.md). Inside it, the usual rules make containers, so a panel with a width of its own
lays out its content by that width. The exception is a menu that is the scroll area's
[direct child](../../glossary.md#direct-child): a menu is as wide as its items, so it is never a
container, and what it holds queries the next container out. A menu that should be a container of
its own width goes in a box in the popover, with the width on either: no longer the scroll area's
direct child, the menu becomes a container by the usual rules.

**A placed box aligned sideways is never a container** (`sl-over` with `sl-align-x-*`): it's as
wide as its content, so it would be 0 wide. One held to both sides follows the usual rules.

**In a document, hide and show query the page.** "Hide below md" means the page is at or below the
md [breakpoint](../../glossary.md#breakpoint), wherever the element sits: the query asks for the
document's [container](../../glossary.md#container) by name, so the layouts around the element don't
become containers for it. On the app's own screens they query the nearest layout around them that
can be a container; with none, the element always shows.

**A hidden block leaves nothing behind.** It stays in the page, but the space between
[blocks](../../glossary.md#block), dividers (`sf-divide-*`) and a [theme](../../glossary.md#theme)'s
rules for a block that follows another count only the blocks shown at the current width, so hiding
a box's first or last block leaves no space or divider at that edge. A long unbroken run of blocks
in one box that each hide or show (hundreds, such as a desktop and a mobile version of every
paragraph) is slow to restyle. Blocks that hide together go in one box, and the box hides: that
costs nothing.
