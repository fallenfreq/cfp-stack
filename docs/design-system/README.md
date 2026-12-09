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

**Theme author** decides how the `sf-` classes look. Sets the [tokens](../glossary.md#token)'
values, such as each [scale step](../glossary.md#scale-step) of a [range token](../glossary.md#range-token)
(how much room `--sf-spacing-xl` is), and writes its own rules for classes where a look needs
different CSS properties, not just different values. A [theme](../glossary.md#theme)'s rules set
looks, never layout: its selectors may name `sl-` classes, to style a
[pinned](../glossary.md#pinned) element or a [scroll area](../glossary.md#scroll-area),
and it places its own `::before` and `::after` decorations, but it never lays out, places or
aligns elements. A box's own padding and border are its looks.

**Component author** writes classes into a component's own markup: a `Card` might always wear
`sf-depth-1`, and a `Dialog` `sf-depth-3`. These choices are in the component's code.

**Content author** writes the page. Mostly that's text and pictures; beyond that, they can put
content in a ready-made component (whose classes come with it), or in a plain
[block](../glossary.md#block) and give it classes themselves in the editor. What they choose is
saved as classes, which stay with the content.

A component written before a [theme](../glossary.md#theme) existed looks **consistent** under it,
not necessarily good: a theme that sets `--sf-spacing-xl` to a huge value breaks any component
using `sf-padding-xl` in a tight space. The system keeps each class's meaning the same under
every theme; choosing sensible values for each [scale step](../glossary.md#scale-step) is left to good
practice.

## The pages

- `vocabulary.md`: what joins the [vocabulary](../glossary.md#vocabulary), and how its class names
  are made.
- `components/cascade-layers.md`: the [cascade layers](../glossary.md#cascade-layer) the system's
  CSS goes in, and which rule wins within one.
- `custom-properties.md`: the kinds of [custom property](../glossary.md#custom-property), the
  prefix each kind takes, and the [parts](../glossary.md#part) the app reads.
- `tokens.md`: the [tokens](../glossary.md#token), [fill](../glossary.md#fill) and
  [ink](../glossary.md#ink), colours and [alpha](../glossary.md#alpha), and when a value should be
  a token.
- `classes.md`: the `sf-` [bundles](../glossary.md#bundle), [variants](../glossary.md#variant),
  and the classes that set one property (semantic and utility).
- `element-markers.md`: the [element markers](../glossary.md#element-marker).
- `essentials/context-and-states.md`: the [context classes](../glossary.md#context-class)
  (`sf-is-*`) and [state classes](../glossary.md#state-class) (`sf-on-*`).
- `high-contrast.md`: the [fixed CSS](../glossary.md#fixed-css)'s rules for
  [high contrast](../glossary.md#high-contrast).
- `essentials/layout.md`: the `sl-` layout classes, the basic layouts they make, and what a
  [theme](../glossary.md#theme) can change.
- `essentials/side-margins.md`, `essentials/scroll-areas.md`, `essentials/placing-over.md`,
  `essentials/responsive.md`: more of layout: side margins,
  [scroll areas](../glossary.md#scroll-area), placing a box over another, and
  [collapse](../glossary.md#collapse).
- `themes.md`: what a theme is.
- `essentials/page-format.md`: the one form of HTML a page is written in.
- `component-blocks.md`: [component blocks](../glossary.md#component-block), which a component
  draws, and writing one.
- `reference/validator-rules.md`: the rules the validator checks, in elements and in CSS.
- `docs/design-system/themes/root-theme/README.md` and `themes/root-theme/parts.md`: our
  [root theme](../glossary.md#root-theme).
- `maintainers/how-its-built.md`, `maintainers/references.md`, `maintainers/todo.md`: how it's
  built, the outside work it draws on, and its open work, for the system's maintainers.

How the editor's screens and [tools](../glossary.md#tools) behave: `docs/editor.md`.
