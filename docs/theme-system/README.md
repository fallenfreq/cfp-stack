---
kind: spec
for: [theme, component, content, maintainers]
---

# The sf/sl Design System

A small vocabulary of CSS classes stored on content nodes. The active theme interprets
them, so the same content renders differently under different themes without migration.

```html
<div class="sl-columns sf-depth-1 sf-variant-featured sf-gap-lg"></div>
```

Two prefixes:

- **`sf-`** for appearance and meaning — surfaces, variants, states, properties.
- **`sl-`** for arrangement — stacks, clusters, grids, splits.

## Three actors

Three actors share the vocabulary; each can work without knowing the others.

**Theme author** decides how `sf-` classes are expressed visually and how shared scales
resolve. Sets scale tokens, and overrides class definitions when the look needs different
CSS properties — not just different values. Themes set looks, never arrangement: a theme
may use `sl-` classes to find things (a pinned edge, a scroll area) and places its own
`::before`/`::after` decorations, but never lays out, places or aligns elements; a box's own
padding and border are its looks.

**Component author** bakes classes into a component's structure. A `Card` might already
wear `sf-depth-1`; a `Dialog`, `sf-depth-3`. These decisions live in code.

**Content author** writes the content. Mostly that's text and images; beyond that they
can wrap content in a pre-built component (whose classes are baked in) or wrap it in a
plain node and apply classes themselves through the editor UI. Their decisions serialise
as classes and travel with the content.

A component authored before a particular theme existed will render **consistently** under
it, not necessarily well — a theme pushing `--sf-spacing-xl` to a huge value will break
any component using `sf-padding-xl` in a tight space. The system enforces consistency of
interpretation; sensible scale choices remain convention.

## The pages

- `vocabulary.md`: what joins the vocabulary, and how its names are made.
- `cascade-layers.md`: the layers, and ties within one.
- `custom-properties.md`: the kinds of custom property, the prefix rule and the parts the app reads.
- `tokens.md`: the tokens, fill and ink, colours and alpha, when a token belongs.
- `classes.md`: the `sf-` classes: bundles, variants, semantic and utility.
- `element-markers.md`: the element markers.
- `context-and-states.md`: `sf-is-*` and `sf-on-*`.
- `high-contrast.md`: the app's fixed rules for high contrast.
- `layout.md`: the `sl-` layout subsystem, its primitives and what a theme can change.
- `side-margins.md`, `scroll-areas.md`, `placing-over.md`, `collapse.md`: layout's parts.
- `themes.md`: what a theme is.
- `page-format.md`: the form a page is written in.
- `component-blocks.md`: blocks drawn by a component, and writing one.
- `validator-rules.md`: the validator's rules.
- `docs/theme-system/root-theme/README.md` and `root-theme/parts.md`: our root theme.
- `how-its-built.md`, `references.md`, `todo.md`: for the system's maintainers.

The editor's screens and tools: `docs/editor.md`.
