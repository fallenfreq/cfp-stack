---
kind: spec
for: [theme, component]
---

# Cascade layers

The layers the system's CSS goes in, in order, and how ties within one are settled.

CSS cascade layers fix the override order regardless of source order:

```css
@layer reset, ui, sf-element, sf-bundle, sf-variant, sf-context, sf-semantic, sf-utility, sf-state, sl-layout, high-contrast;
```

Layers are declared lowest to highest priority; inline styles override all of them.

| Layer           | Holds                                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `reset`         | Fixed starting point: browser differences evened out, element defaults cleared, and the fixed CSS's defaults any set value beats (the space between a page's blocks, a stack's padding) — lowest |
| `ui`            | Component `<style>` blocks — above the reset, below every other layer                                                                                                                            |
| `sf-element`    | Bare element rules (`table`) and element markers (`sf-chip`, `code.sf`)                                                                                                                          |
| `sf-bundle`     | Multi-property bundles (depth, heading, loudness, size, boundary, divide)                                                                                                                        |
| `sf-variant`    | `sf-variant-*` — override selected bundle properties to express intent                                                                                                                           |
| `sf-context`    | `sf-is-*`, `sf-flush` — JS-detected or author-declared runtime conditions (overflow, sticky, edge, etc.)                                                                                         |
| `sf-semantic`   | Single-property semantic token bindings, auto-derived from tokens (e.g. `sf-fg_primary`)                                                                                                         |
| `sf-utility`    | Single-property bindings to a scale step (e.g. `sf-text-xl`), plus editor palette pairings                                                                                                       |
| `sf-state`      | `sf-on-*` — interaction modifiers (highest so hover/focus win over utilities)                                                                                                                    |
| `sl-layout`     | `sl-*` — layout behaviour (above the theme's layers, so it wins where it sets a property)                                                                                                        |
| `high-contrast` | The app's fixed rules for high contrast, for every theme (high-contrast.md) — highest                                                                                                            |

Bundles are the authoring baseline. Single-property classes (semantic, utility) are
per-property overrides — they outrank variant because explicit property intent beats
bundle-level meaning. A variant modifies only the properties it touches; every other
bundle property survives.

`sf-utility` holds two sublayers: scale utilities (`sf-text-xl`) and editor palette +
alpha pairings (`sf-bg-primary-5` + `sf-bg-alpha-3`). Both emit as `@layer sf-utility`
blocks and share cascade order.

`sl-` layout classes govern arrangement. Mostly they set properties no `sf-` class
touches; where they do overlap, layout wins by design (but for its defaults in `reset`) —
`sl-inset` and `sl-inset-line` replace a chrome box's side padding with the inset margin,
keeping its top and bottom padding.

All class definitions — defaults and theme overrides alike — must live inside their
matching `@layer` block. **Unlayered CSS beats all layered CSS** regardless of
specificity, so an override written outside a layer would silently destroy the order.
Token declarations (`.theme-x { --sf-X: ... }`) are exempt — custom properties cascade
per-property by specificity and don't need to live in a layer.

## Ties within a layer

When two classes on one element set the same property in the same layer, with equal
specificity, **a modifier beats the thing it modifies**, whatever order the names sort in:
`sl-split sl-align-y-end` aligns to the end, and `sf-size-xs` sets the padding of an
`sf-depth-1` card. For `sf-` classes, each class carries an order number (default 0)
that settles these ties; modifiers such as `sf-size-*` carry a higher one. The number
only breaks ties — it never crosses layers and never beats a more specific combination
of classes. It belongs to the vocabulary, so themes can't change it. `sl-` classes are
fixed CSS, where modifiers (`sl-align-*`, `sl-inset-line`) are simply written after the
layouts they modify.

Themes restyle classes; they don't outrank combinations. A theme's rule for a class
beats the root rule for the same class, and the nearest theme wins when themes nest.
The order number settles ties within the root's rules and within one theme's: a theme's
rule beats the root's in the same layer whatever their numbers, as CSS ranks a scoped
rule first. So a theme that restyles what a modifier changes (a depth's padding, which a
size sets) restyles the modifier too, in its own rules.
A theme rule doesn't beat a more specific root combination
(`.sf-depth-1.sf-loudness-3`). A theme that restyles a layout's own alignment would
also beat the alignment modifiers, so alignment is not a theme's to change — themes
change looks, not arrangement.
