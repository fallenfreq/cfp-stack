---
kind: spec
for: [component, maintainers]
---

# Component blocks

Blocks rendered by a Vue component, such as the layout blocks: the two boxes each one is, how
theme rules and the fixed `sl-` CSS reach the blocks inside, and, for component authors, how to
write one.

A block rendered by a Vue component (a TipTap node view) is two boxes, in the editor and on
published pages:

```text
component root                the block's box: wears the node's classes
  [data-node-view-content]    content box, rendered where the component puts <slot />
    the child blocks
```

The component's root is the block's box, as a plain block is one box: its parent places it,
and it wears TipTap's `data-node-view-wrapper` marker and the classes the editor adds while
you work (`sf-on-targeted` when it's selected or chosen with others, `sf-is-error` or
`sf-is-warning` for a warning).

**Rules are written for the content tree.** Theme rules and fixed `sl-` CSS are written as if
a block's child blocks were its children (`.sf-divide-y > * + *`, `.sl-inset > .sl-bleed`).
The generator rewrites each rule as it emits the stylesheet, so a child step also reaches the
blocks in a component's content box:

- **A layout's content box steps aside** (`display: contents`), so the blocks inside are the
  layout's own items. They follow the component's own parts as siblings: in a divided layout
  with a heading of its own, the first block gets a line.
- **"After any block" means after a shown block.** A step from any block to a later one
  (`* + X`, `* ~ X`) is also written once per width band, after a block shown there, so a
  block hidden at this width isn't counted (collapse.md). A placed box
  (`sl-over`) isn't counted either, before or after. Only "any block"
  can be: in `h2 + p` a block hidden between the two still counts, as CSS can't say "the
  nearest shown block before it is a heading".
- Rewritten rules keep their weight.
- **What can't be rewritten:** a `:has()` inside another `:has()` (the browser would drop the
  whole rule), a `:has()` or a child or sibling step inside `:not()`, `:is()` or `:where()`, a
  sibling step straight inside `:has()`, and a selector that already names the two boxes'
  markers (`data-node-view-wrapper`, `data-node-view-content`). A theme rule like that is
  emitted as written, with a warning, and misses component blocks; fixed CSS like that throws as
  soon as the code loads.

Which boxes measure width for collapse is in collapse.md, "Which box is the container".

**Writing a component block** (component author). Content authors put blocks in your
component, so these keep the system's layout working around and inside it:

- **Render one root element and let attributes fall through** (Vue's default, no
  `inheritAttrs: false`). The root is then the block's box: it wears the node's classes and
  TipTap's marker, without which the block doesn't show.
- **Don't declare `click`, `pointerdown`, `mousedown`, `copy`, `cut` or `paste` as your
  component's own events** (`emits`). The editor listens for them on your root; declared, they
  reach your component instead, and selecting the block by clicking, locking its own parts,
  and copy and paste stop working.
- **Keep your CSS in a cascade layer** (`@layer ui`, as the app's components do). Where your
  block sits (hide, show, pin, bleed) is set on your root in the layout layer, which beats
  `ui` but loses to CSS outside any layer.
- **Put `<slot />` directly in the root** when the blocks should be your layout's items.
  Anything in between makes them that box's items instead.
- **Don't give the root a height of its own to fill a row** (`height: 100%`). In a row it
  stretches already; a height of your own fills the row even when the page builder aligns the
  row's blocks to the top or middle (measured in Chrome and WebKit).
- **Avoid width containers of your own.** A width container takes no width from its content,
  so your block is 0 wide wherever its width comes from its content (a cluster, a table
  cell). If you need one, name it and query it by name
  (`container: my-card / inline-size`, `@container my-card (…)`). A name doesn't stop the
  system's queries from finding it; it makes sure yours find it.
- **Don't size the slot by its content in your own CSS** (a flex row, `fit-content`): a
  collapsing block inside it would be 0 wide. Use `sl-` classes for that; the system knows
  their content-sized spots.
- **Prefer `overflow: clip` to `overflow: hidden`.** `hidden` makes the box a scroll area,
  so a pinned block inside stops sticking.
- **Put a layout of your own around a collapsing layout in your component** (a Stack will do),
  or give your root one. A collapsing layout measures the nearest layout around it (Stack,
  Cluster, Columns, Split, Centre, inset or grid); with none of yours, it measures the page
  around your block, so where the block is placed changes when it stacks. Measured:
  Columns in a box with no layout, in one side of a Split, stacked when the whole Split was
  640px (their side 312px); with a Stack around them, when their side was.
