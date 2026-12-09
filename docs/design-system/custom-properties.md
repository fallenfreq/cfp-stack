---
kind: spec
for: [theme, component]
---

# Custom property conventions

## Parts the app reads

Three `--sfx-` [parts](../glossary.md#part) are read by the app's own CSS, the same under every
[root theme](../glossary.md#root-theme), so a root theme that draws what they describe sets them.
Each is registered as not inherited, so a box's part doesn't reach the boxes inside it.

| Part               | Says                                                                                      | Read by                                                                            | Unset           |
| ------------------ | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------- |
| `--sfx-line-width` | how wide the line round an element is                                                     | [high contrast](../glossary.md#high-contrast)'s focus ring, drawn outside the line | `--sf-stroke-2` |
| `--sfx-line-gap`   | the gap between that line and the element                                                 | the same ring; a swatch's focus outline in high contrast                           | no gap          |
| `--sfx-ring-alpha` | the focus ring's [alpha](../glossary.md#alpha): 0 for a look that shows focus another way | the default focus outline                                                          | full            |

## Theme tokens

[Tokens](../glossary.md#token) are the values a [theme](../glossary.md#theme) sets. Each is a
[semantic token](../glossary.md#semantic-token) (words joined by an underscore: `--sf-fg_primary`)
or a [range token](../glossary.md#range-token) (its step after a hyphen: `--sf-primary-5`,
`--sf-radius-2`). The full details are in tokens.md.

## Pair properties

The shadow family goes through two [pair properties](../glossary.md#pair-property):
`sf-shadow-<size>` reads `--sf-shadow-color`; `sf-shadow-color-*` sets `--sf-shadow-color` to a
value that itself reads `--sf-shadow-alpha`; and `sf-shadow-alpha-*` sets that. Because
`--sf-shadow-color` is a pair property (not a [part](../glossary.md#part) only rules write), an
[inline style](../glossary.md#inline-style) on a page (`style="--sf-shadow-color: ..."`) beats every
[cascade layer](../glossary.md#cascade-layer).

## Layout channels

Inside a component, a layout (the gap between a button's icon and its label, or between a
picker's controls) reads the channel with a [scale step](../glossary.md#scale-step) as its
fallback: `gap: var(--sf-gap, var(--sf-spacing-xs))`, so `sf-gap-*` on that same element changes
it. A scale step alone (`var(--sf-spacing-xs)`) isn't the way: it leaves `sf-gap-*` nothing to
change.
