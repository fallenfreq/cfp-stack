---
kind: spec
for: [theme, component]
---

# Cascade layers

The layers the system's CSS goes in, in order, and how ties within one are settled.

[Cascade layers](../../glossary.md#cascade-layer) decide which rule wins, whatever order the rules
are written in:

```css
@layer reset, ui, sf-element, sf-bundle, sf-variant, sf-context, sf-semantic, sf-utility, sf-state, sl-layout, high-contrast;
```

The layers are listed lowest first; an [inline style](../../glossary.md#inline-style) beats them
all.

| Layer           | Holds                                                                                                                                                                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reset`         | The starting point: browsers' differences evened out, their default styles for elements cleared, and the [fixed CSS](../../glossary.md#fixed-css)'s defaults, which any value set elsewhere beats (the space between a page's blocks, a stack's padding). Lowest |
| `ui`            | Components' `<style>` blocks: above the reset, below every other layer                                                                                                                                                                                           |
| `sf-element`    | Rules with only an [element selector](../../glossary.md#element-selector) (`table`), and [element markers](../../glossary.md#element-marker) (`sf-chip`, `code.sf`)                                                                                              |
| `sf-bundle`     | [Bundles](../../glossary.md#bundle): classes that set several properties for one meaning ([depth](../../glossary.md#depth), heading, [loudness](../../glossary.md#loudness), size, boundary, divide)                                                             |
| `sf-variant`    | `sf-variant-*`: change some of a bundle's properties to show intent                                                                                                                                                                                              |
| `sf-context`    | `sf-is-*`, `sf-flush`: [context classes](../../glossary.md#context-class), set by code or written by the author (overflowing, [stuck](../../glossary.md#stuck), touching the screen's edge, and so on)                                                           |
| `sf-semantic`   | A class made for each [semantic token](../../glossary.md#semantic-token), setting one property to it (`sf-fg_primary`)                                                                                                                                           |
| `sf-utility`    | Classes that set one property to a [scale step](../../glossary.md#scale-step) (`sf-text-xl`), and the editor's colour and [alpha](../../glossary.md#alpha) classes, which work in pairs                                                                          |
| `sf-state`      | `sf-on-*`: [state classes](../../glossary.md#state-class), above `sf-utility` so hover and focus win over its classes                                                                                                                                            |
| `sl-layout`     | `sl-*`: layout, above the [theme](../../glossary.md#theme)'s layers, so it wins where it sets a property                                                                                                                                                         |
| `high-contrast` | The app's fixed rules for [high contrast](../../glossary.md#high-contrast), for every theme (docs/design-system/themes/README.md, "High contrast"). Highest                                                                                                      |

An author starts from bundles. A class that sets one property (in `sf-semantic` or `sf-utility`)
changes just that property, and outranks a [variant](../../glossary.md#variant): a property the
author set outright beats what a bundle means. A variant changes only the properties it sets; the
bundle's other properties stay.

`sf-utility` holds two groups of classes: those set to a scale step (`sf-text-xl`), and the
editor's colour and alpha pairs (`sf-bg-primary-5` with `sf-bg-alpha-3`). Both are written as
`@layer sf-utility` blocks, so they share one cascade order.

`sl-` classes decide the layout. Most set properties no `sf-` class sets; where both set one, the
layout class wins, as designed (except for its defaults, which are in `reset`). `sl-inset` and
`sl-inset-line` replace a [surface](../../glossary.md#surface)'s side padding with the
[inset](../../glossary.md#inset)'s side margins, and keep its top and bottom padding.

Every rule for a class, the [root theme](../../glossary.md#root-theme)'s and other themes' alike,
must be inside its layer's `@layer` block. **CSS outside any layer beats all CSS in a layer**,
whatever its [specificity](../../glossary.md#specificity), so a rule written outside a layer would
quietly undo the order. A theme's [token](../../glossary.md#token) values
(`.theme-x { --sf-name: … }`) are the exception:
[custom properties](../../glossary.md#custom-property) cascade one property at a time, by
specificity, and don't need a layer.

## Ties within a layer

When two classes on one element set the same property in the same layer, with equal
[specificity](../../glossary.md#specificity), **a modifier beats the thing it modifies**, whichever
name comes first alphabetically: `sl-split sl-align-y-end` aligns to the end, and `sf-size-xs`
sets the padding of an `sf-depth-1` card. For `sf-` classes, each class carries an order number
(0 unless set) that settles these ties; modifiers such as `sf-size-*` carry a higher one. The
number only breaks ties: it never crosses layers and never beats a more specific
[compound selector](../../glossary.md#compound-selector). It belongs to the
[vocabulary](../../glossary.md#vocabulary), so [themes](../../glossary.md#theme) can't change it.
`sl-` classes are [fixed CSS](../../glossary.md#fixed-css), where modifiers (`sl-align-*`,
`sl-inset-line`) are written after the layouts they modify.

Themes restyle classes; they don't outrank compound selectors. A theme's rule for a class beats the
[root theme](../../glossary.md#root-theme)'s rule for the same class, and the nearest theme wins
when themes nest. The order number settles ties within the root theme's rules and within one
theme's: a theme's rule beats the root theme's in the same layer whatever their numbers, as CSS
ranks a scoped rule first. So a theme that restyles what a modifier changes (a
[depth](../../glossary.md#depth)'s padding, which a size sets) restyles the modifier too, in its own
rules. A theme's rule doesn't beat a more specific compound selector of the root theme's
(`.sf-depth-1.sf-loudness-3`). A theme that restyled a layout's own alignment would also beat the
alignment modifiers, so alignment isn't a theme's to change: themes change looks, not layout.
