---
kind: spec
for: [theme, component, content, maintainers]
---

# Validator and linter

Rules the system relies on that nothing else checks: the editor runs those that can break on a
page; the IDE linter and a theme's save, the rest (later). Each has a name and warns in plain
terms; its reason is in the section it names, so it's written once.

**Where a rule shows:** wherever its problem can happen (the editor: `docs/editor.md`, "The
editor"; the places to come: `todo.md`, "The validator and linter").

**Rules that read elements** (a page's blocks; pages, screens and components in files)

- **`no-duplicate-id`**: two elements with one id ("two blocks share the id …"): a link to it
  goes to the first.
- **`one-arrangement-per-box`**: a box with two arrangements, a component block's own included
  (layout.md, "Layout primitives", "One arrangement per box").
- **`no-bleeding-center`**: `sl-center` with `sl-bleed`, a Centre block included. A centred
  reading column that also spans edge to edge has no clear meaning. For a band holding a
  centred column, set a Card or a Stack to bleed and put a Centre in it (side-margins.md).
- **`no-collapse-straight-in-columns`**: a collapsing layout straight in a column of a split,
  Columns or a grid: it measures the whole layout, so it stacks only when that is narrow. To
  stack by the column's width, put it in an `sl-stack` in that column (collapse.md). An inset is left out: a layout straight in one stacks late only by the inset's two
  margins (48px with a 24px page margin), and bands holding Columns are common.
- **`no-over-with-placement`**: `sl-over` with `sl-pin-*`, `sl-bleed`, `sl-center` or `sl-row`,
  which place the box too, so one loses (placing-over.md).
- **`no-over-in-component`**: `sl-over` straight in a component block, where it sits on the
  wrong box (placing-over.md).
- **`require-picture-size`**: a picture with no size of its own (layout.md, "Layout primitives", "A picture's space before it loads").
- **`valid-heading-class`**: an `sf-heading-*` class on a block that isn't a heading, as the
  line Enter makes after a heading with one of its own gets, or two on one heading: body text
  takes its weight from a utility, not a heading's bundle, and a heading has one prominence
  (vocabulary.md, "Vocabulary governance").
- **`prefer-center-around-video`** (a suggestion): `sl-center` on a video. A Centre holding the
  video (the video's own style `max-width: none`) lays out the same; both work, it only points out the usual
  way.
- **`prefer-overlay-on-over`** (a suggestion): `sl-over` without `sf-is-overlay` (placing-over.md).
- **`max-hide-show-run`** (a suggestion): 100 or more side-by-side blocks in a row that each
  hide or show by width: put the blocks that hide together in one box and hide the box
  (collapse.md).
- **`no-hide-show-without-layout`**: `sl-hide-below-*` or `sl-show-below-*` on an app screen
  with no layout around it: it never hides, and the rules for shown blocks can't tell, so a
  divide line after it is lost. In a page they measure the page wherever the block sits, so this
  is for screens only (collapse.md).

**Rules that read CSS**, each naming whose: a theme's rules, a component's styles or a block's
own style.

- **`no-layout-on-sl-classes`** (a theme's rules): a rule that sets layout on an `sl-` class.
  Themes set looks only (layout.md).
- **`valid-selector-shape`** (a theme's rules): a selector outside a closed set of shapes, as
  selectors are free text today. The shapes that can't reach through component blocks are
  outside it (component-blocks.md).
- **`no-after-particular-block`** (a theme's rules): a rule that picks a block right after a
  particular one (`h2 + p`): a block hidden between them still counts, and a theme author can't
  know where pages hide blocks. "After any block" (`* + *`) counts only shown blocks (component-blocks.md).
- **`no-container-units`** (any CSS): container units (`cqw`, `cqi`) in a value: what they
  measure depends on where the system puts width containers (collapse.md).
- **`require-channel-fallback`** (any CSS): `var(--sf-gap)` or `var(--sf-padding)` with no
  fallback in a larger value (`calc(var(--sf-padding) + 1rem)`, `var(--sf-gap) 1rem`): unset,
  the whole value is dropped, not just its part. As the whole value, unset means none, which is
  what a reader with no default means (custom-properties.md, "Layout channels").
- **`no-width-container`** (any CSS): a width container (`container-type`, or the `container`
  shorthand), or the size containment one has (`contain: size`, `inline-size` or `strict`). It
  takes no width from its content, so it's 0 wide wherever its width comes from its content,
  such as in a cluster (component-blocks.md, "Writing a component block").
- **`no-overflow-hidden`** (any CSS, on a box that can hold blocks: a theme's rules, a
  component's box around its slot, a block's own style): `overflow: hidden` makes the box a
  scroll area, so a pinned block inside stops sticking; `overflow: clip` clips without that
  (component-blocks.md, "Writing a component block").
- **`no-content-sized-box`** (any CSS, on a box that can hold blocks: a theme's rules, a
  component's box around its slot, a block's own style): a box that sizes what's inside by its
  content: a flex row; a box that takes its content's width (an inline or table display, a
  float, or `position: absolute` or `fixed`, with no width of its own; a width of
  `fit-content`, `max-content` or `min-content`); items aligned instead of stretched; or grid
  columns sized by their content.
  The system doesn't know the spot, so a layout in it that holds a collapsing block is 0 wide
  (collapse.md).
- **`prefer-theme-color`** (a suggestion; a block's own style, and the styles its text and
  inline blocks are written with): a fixed colour, in any property: a hex, a colour function
  holding no variable, or a named colour, as CSS's grammar for the property reads it (not
  `transparent` or `currentColor`). It doesn't change with the theme (page-format.md, "The colour tools offer the theme's colours only"). A
  value holding a variable, or a word for every property (`inherit`), is left out, by every
  `prefer-theme-*` rule alike (`validator/ownValue.ts`).
- **`prefer-theme-radius`** (a suggestion; where `prefer-theme-color` looks): a corner size other
  than 0 on any corner property. It doesn't change with the theme (page-format.md, "Corners"). Square is square in
  every theme, so 0 is left out; a value holding a variable may be the theme's size.
- **`prefer-theme-text`** (a suggestion; where `prefer-theme-color` looks): a font, size, line
  height or letter spacing of its own, or a `font`. It isn't one of the theme's (page-format.md, "A look of its own"): a size in `em` grows with the theme's, but is pointed out
  too. Its properties are the looks' (`shared/textLooks.ts`), so a new look is checked too.
- **`require-container-name`** (a component's styles): an `@container` query without a name
  (component-blocks.md, "Writing a component block").
- **`no-root-height`** (a component's styles): a height on the component's root (`height`,
  `block-size`): it fills a row however the page builder aligns the row's blocks (component-blocks.md, "Writing a component block").
- **`require-cascade-layer`** (a component's styles): CSS outside a cascade layer (component-blocks.md, "Writing a component block").

**Rules that read a component's code** (component-blocks.md, "Writing a component block")

- **`one-root-element`**: more than one root element, or `inheritAttrs: false`, so the root
  doesn't wear the node's classes.
- **`require-slot-in-root`**: `<slot />` that isn't a direct child of the root.
- **`no-editor-events-in-emits`**: `click`, `pointerdown`, `mousedown`, `copy`, `cut` or
  `paste` in `emits`.
- **`no-collapse-measuring-outside`**: a collapsing layout in a component with no layout of
  the component's own around it, so it measures the page around the block. A component is
  checked inside once, when it's made or added; a page reads only its root.
