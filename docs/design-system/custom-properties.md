---
kind: spec
for: [theme, component]
---

# Custom property conventions

The [custom properties](../glossary.md#custom-property) a [theme](../glossary.md#theme) or
component meets, by kind: they look alike but play different roles. The prefix rule:

> `--sf-*`: a value an author could reasonably write in an
> [inline style](../glossary.md#inline-style).
> `--sfx-*`: only CSS rules write it, for other rules to read.

| Kind                                            | Example                                | Set by                                                                        | Read by                                                      |
| ----------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------ |
| [Theme token](../glossary.md#token)             | `--sf-primary-5`, `--sf-fg_primary`    | The [theme class](../glossary.md#theme-class) (`.theme-x { --sf-name: ... }`) | Rules in every [cascade layer](../glossary.md#cascade-layer) |
| [Pair property](../glossary.md#pair-property)   | `--sf-bg-alpha`, `--sf-shadow-color`   | A utility class in its family; an inline style beats it                       | Another class in the same family                             |
| [Layout channel](../glossary.md#layout-channel) | `--sf-gap`, `--sf-padding`             | `sf-gap-*` / `sf-padding-*` / `sf-size-*`; never inherited                    | The element that wears the class                             |
| [Part](../glossary.md#part) the app reads       | `--sfx-line-width`, `--sfx-ring-alpha` | The [root theme](../glossary.md#root-theme)'s rules; never inherited          | The app's own CSS                                            |

Every other `--sfx-` part is a root theme's own (ours: root-theme/parts.md) or kept to itself by
the app's [fixed CSS](../glossary.md#fixed-css); no page or component sets one.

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

A [pair property](../glossary.md#pair-property) lets two classes make one CSS property together,
without an [inline style](../glossary.md#inline-style). The colour class sets the CSS property,
reading the pair property; the [alpha](../glossary.md#alpha) class sets the pair property.

```css
@layer sf-utility {
	.sf-bg-primary-5 {
		--sf-bg-alpha: 1; /* reset */
		background-color: rgb(var(--sf-primary-5) / var(--sf-bg-alpha));
	}
	.sf-bg-alpha-3 {
		--sf-bg-alpha: var(--sf-alpha-3); /* sets the pair property */
	}
}
```

The colour class must reset the pair property: otherwise, with no alpha class, the colour takes
whatever alpha it inherits or another rule sets.

The pairs, each in one family: `sf-bg-*` + `sf-bg-alpha-*`, `sf-color-*` + `sf-color-alpha-*`,
`sf-border-*` + `sf-border-alpha-*`, `sf-shadow-color-*` + `sf-shadow-alpha-*`.

The shadow family goes through two pair properties: `sf-shadow-<size>` reads `--sf-shadow-color`;
`sf-shadow-color-*` sets `--sf-shadow-color` to a value that itself reads `--sf-shadow-alpha`;
and `sf-shadow-alpha-*` sets that. Because `--sf-shadow-color` is a pair property (not a
[part](../glossary.md#part) only rules write), an inline style on a page
(`style="--sf-shadow-color: ..."`) beats every [cascade layer](../glossary.md#cascade-layer).

## Layout channels

[Layout channels](../glossary.md#layout-channel) carry a value from an `sf-` class to an `sl-`
layout class: `sf-gap-md` sets `--sf-gap`, and `sl-stack` on the same element reads it. Both
channels are registered as not inherited (`@property … inherits: false`, in the
[fixed CSS](../glossary.md#fixed-css)'s reset), so a spacing class applies to the element that
wears it and nothing inside takes it on: a stack inside a stack keeps its own gap, and a button
inside a spaced row keeps its own.

Every rule that reads a channel gives its own fallback, or none where an unset value already
means no spacing (`sl-center`'s side padding, `sl-stack`'s padding). The layouts use
`gap: var(--sf-gap, var(--sf-spacing-md))`; chips, tags, statuses and
[counters](../glossary.md#counter) use `var(--sf-padding, var(--sf-spacing-2xs))`. A rule can
go without one only where the channel is the whole value: as part of a larger value
(`calc(var(--sf-padding) + 1rem)`), an unset channel drops the whole value, not just its part. A
[surface](../glossary.md#surface)'s padding reads `--sf-padding`, so `sf-size-*` on the same
element changes it. `sl-stack` reads it as a default in the lowest
[cascade layer](../glossary.md#cascade-layer), so padding the [theme](../glossary.md#theme) gives
the same box wins; a centred stack (`sl-center`) keeps to its side padding.

Channels look like [tokens](../glossary.md#token), as they share the `--sf-` prefix, but they are
[custom properties](../glossary.md#custom-property) set by classes, not values a theme sets.

Inside a component, a layout (the gap between a button's icon and its label, or between a
picker's controls) reads the channel with a [scale step](../glossary.md#scale-step) as its
fallback: `gap: var(--sf-gap, var(--sf-spacing-xs))`, so `sf-gap-*` on that same element changes
it. A scale step alone (`var(--sf-spacing-xs)`) isn't the way: it leaves `sf-gap-*` nothing to
change.
