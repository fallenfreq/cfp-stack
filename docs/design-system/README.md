---
kind: spec
for: [theme, component, content, maintainers]
---

# The sf/sl Design System

A small [vocabulary](../glossary.md#vocabulary) of CSS classes written on a page's
[blocks](../glossary.md#block). The active [theme](../glossary.md#theme) decides how they look,
so the same page looks different under different themes with nothing in it changed.

```html
<div class="sl-columns sf-depth-1 sf-variant-featured sf-gap-lg"></div>
```

Two prefixes:

- **`sf-`** for looks and meaning: [element markers](../glossary.md#element-marker),
  [bundles](../glossary.md#bundle), [variants](../glossary.md#variant),
  [context](../glossary.md#context-class) and [state classes](../glossary.md#state-class), and
  classes that set one property to a [token](../glossary.md#token)'s value (`sf-fg_primary`,
  `sf-text-xl`).
- **`sl-`** for layout: stacks, clusters, grids, splits and more.

## Three actors

Three actors, the theme, component and content authors, share the
[vocabulary](../glossary.md#vocabulary); each can work without knowing about the others.

**Theme author**: docs/design-system/themes/README.md.

**Component author** writes classes into a component's own markup: a `Card` might always wear
`sf-depth-1`, and a `Dialog` `sf-depth-3`. These choices are in the component's code.

**Content author** writes the page. Mostly that's text and pictures; beyond that, they can put
content in a ready-made component (whose classes come with it), or in a plain
[block](../glossary.md#block) and give it classes themselves in the editor. What they choose is
saved as classes, which stay with the content.

## The pages

- `essentials/naming.md`: How classes and [tokens](../glossary.md#token) are named.
- `essentials/boxes.md`: Depth, [loudness](../glossary.md#loudness), size and variants.
- `essentials/colour.md`: Colour.
- `essentials/text.md`: Text.
- `essentials/spacing.md`: Spacing.
- `essentials/corners-lines-shadows.md`: Corners, lines and shadows.
- `vocabulary.md`: what joins the [vocabulary](../glossary.md#vocabulary), and how its class names
  are made.
- `components/cascade-layers.md`: the [cascade layers](../glossary.md#cascade-layer) the system's
  CSS goes in, and which rule wins within one.
- `tokens.md`: the [tokens](../glossary.md#token), [fill](../glossary.md#fill) and
  [ink](../glossary.md#ink), colours and [alpha](../glossary.md#alpha), and when a value should be
  a token.
- `classes.md`: the `sf-` [bundles](../glossary.md#bundle), [variants](../glossary.md#variant),
  and the classes that set one property (semantic and utility).
- `components/element-markers.md`: the [element markers](../glossary.md#element-marker).
- `essentials/context-and-states.md`: the [context classes](../glossary.md#context-class)
  (`sf-is-*`) and [state classes](../glossary.md#state-class) (`sf-on-*`).
- `essentials/layout.md`: the `sl-` layout classes, the basic layouts they make, and what a
  [theme](../glossary.md#theme) can change.
- `essentials/side-margins.md`, `essentials/scroll-areas.md`, `essentials/placing-over.md`,
  `essentials/responsive.md`: more of layout: side margins,
  [scroll areas](../glossary.md#scroll-area), placing a box over another, and
  [collapse](../glossary.md#collapse).
- `themes/README.md`: Themes.
- `essentials/page-format.md`: the one form of HTML a page is written in.
- `components/README.md`: Components.
- `reference/validator-rules.md`: the rules the validator checks, in elements and in CSS.
- `docs/design-system/themes/root-theme/README.md` and `themes/root-theme/parts.md`: our
  [root theme](../glossary.md#root-theme).
- `maintainers/how-its-built.md`, `maintainers/references.md`, `maintainers/todo.md`: how it's
  built, the outside work it draws on, and its open work, for the system's maintainers.

How the editor's screens and [tools](../glossary.md#tools) behave: `docs/editor.md`.
