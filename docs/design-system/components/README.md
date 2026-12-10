---
kind: spec
for: [theme, component, maintainers]
---

# Components

The rules a component's markup and CSS follow: the two boxes a
[component block](../../glossary.md#component-block) is, writing one, and the classes and
[tokens](../../glossary.md#token) its CSS uses.

A block rendered by a Vue component (a TipTap [node view](../../glossary.md#node-view)) is two
boxes, in the editor and on published pages:

```text
component root                the block's box: wears the block's classes
  [data-node-view-content]    content box, rendered where the component puts <slot />
    the child blocks
```

The component's root is the block's box, as a plain block is one box: its parent places it,
and it wears TipTap's `data-node-view-wrapper` marker and the classes the editor adds while
you work (`sf-on-targeted` when it's selected, on its own or with others; `sf-is-error` or
`sf-is-warning` when it's flagged as a [problem](../../glossary.md#problem) or a
[suggestion](../../glossary.md#suggestion)).

**A layout's content box draws nothing**
([`display: contents`](../../glossary.md#display-contents)), so the
[blocks](../../glossary.md#block) inside are laid out as the layout's own items. They come after
the component's own parts, as their siblings: in a divided layout with a heading of its own, the
first block gets a line.

Which boxes are [containers](../../glossary.md#container), whose width a
[collapsing](../../glossary.md#collapse) layout queries, is in responsive.md, "Which box is the
container".

**Writing a component block** (component author). Content authors put
[blocks](../../glossary.md#block) in your component, so these keep the system's layout working
around and inside it:

- **Render one root element and let attributes fall through** (Vue's default, no
  `inheritAttrs: false`). The root is then the [block](../../glossary.md#block)'s box: it wears the
  block's classes and TipTap's marker, without which the block doesn't show.
- **Don't declare `click`, `pointerdown`, `mousedown`, `copy`, `cut` or `paste` as your
  component's own events** (`emits`). The editor listens for them on your root; declared, they
  reach your component instead, and selecting the [block](../../glossary.md#block) by clicking,
  locking its own parts, and copy and paste stop working.
- **Keep your CSS in a cascade layer** (`@layer ui`, as the app's components do). Where your
  [block](../../glossary.md#block) sits (hide, show, pin, [bleed](../../glossary.md#bleed)) is set
  on your root in the layout layer, which beats `ui` but loses to CSS outside any layer.
- **Put `<slot />` directly in the root** when the [blocks](../../glossary.md#block) should be your
  layout's items. Anything in between makes them that box's items instead.
- **Don't give the root a height of its own to fill a row** (`height: 100%`). In a row it
  stretches already; a height of your own fills the row even when the page builder aligns the
  row's [blocks](../../glossary.md#block) to the top or middle (measured in Chrome and WebKit).
- **Avoid containers of your own.** A [container](../../glossary.md#container) takes no width from
  its content, so your [block](../../glossary.md#block) is 0 wide wherever its width comes from its
  content (a cluster, a table cell). If you need one, name it and query it by name
  (`container: my-card / inline-size`, `@container my-card (…)`). A name doesn't stop the
  system's [container queries](../../glossary.md#container-query) from finding it; it makes sure
  yours find it.
- **Don't size the slot by its content in your own CSS** (a flex row, `fit-content`): a
  [collapsing](../../glossary.md#collapse) [block](../../glossary.md#block) inside it would be 0
  wide. Use `sl-` classes for that; the system knows which of their boxes are sized by their
  content.
- **Prefer `overflow: clip` to `overflow: hidden`.** `hidden` makes the box one that scrolls
  (with no scrollbar), so a [pinned](../../glossary.md#pinned) [block](../../glossary.md#block)
  inside stops sticking.
- **Put a layout of your own around a collapsing layout in your component** (a Stack will do),
  or give your root one. A [collapsing](../../glossary.md#collapse) layout queries the nearest
  layout around it that can be a [container](../../glossary.md#container) (responsive.md, "Which box
  is the container"); with none of yours, it queries the page around your
  [block](../../glossary.md#block), so when your layout stacks depends on where the block is placed.
  Measured: Columns in a box with no layout, in one side of a Split, stacked when the whole Split
  was 640px (their side 312px); with a Stack around them, when their side was.

**Component authors: a class first, then a token named for its use.** A component's author
doesn't use the colour and [alpha](../../glossary.md#alpha) classes (page-format.md, "Classes, not
values"). They choose, in this order:

1. A class that says what the element is, such as `sf-depth-1` for a card (naming.md, "The
   vocabulary is the contract; the CSS properties a class sets are the theme's choice").
2. In the component's own CSS, a [token](../../glossary.md#token) named for its use, such as
   `--sf-border_color` for a dividing line.
3. Only if no such token fits, a step of a range, such as `--sf-primary-3`.

Why: so the component still looks right when the theme changes. Each theme decides how a card or a
dividing line looks; a range step is only a value, and it may not suit another theme.

Scrolling's part for component authors: scroll-areas.md, "Component authors".

## Layout channels

Inside a component, a layout (the gap between a button's icon and its label, or between a
picker's controls) reads the channel with a [scale step](../../glossary.md#scale-step) as its
fallback: `gap: var(--sf-gap, var(--sf-spacing-xs))`, so `sf-gap-*` on that same element changes
it. A scale step alone (`var(--sf-spacing-xs)`) isn't the way: it leaves `sf-gap-*` nothing to
change.
