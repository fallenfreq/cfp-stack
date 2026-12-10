---
kind: spec
for: [theme, component, content, maintainers]
---

# Spacing

A [theme](../../glossary.md#theme) sets how much room sits between and around things, as a range of
[tokens](../../glossary.md#token) from `none` to `xl`. A page builder picks a step with a class:
`sf-gap-*` for the room between a layout's blocks, and `sf-padding-*` for the room inside a box's
edges.

<!-- begin token list: --sf-spacing-* -->

```text
--sf-spacing-*   How much room sits between and around things, from none to the most
                 steps: none, 2xs, xs, sm, md, lg, xl
                 classes: sf-gap-*, sf-padding-*
```

<!-- end token list -->

## Utility classes

Each class sets a [layout channel](../../glossary.md#layout-channel) to one
[scale step](../../glossary.md#scale-step) of the spacing range, and is named as its
[token](../../glossary.md#token) is (naming.md, "Naming convention"):

```text
sf-gap-md          --sf-gap:        var(--sf-spacing-md)
sf-padding-lg      --sf-padding:    var(--sf-spacing-lg)
```

Neither class sets `gap` or `padding` itself. Each sets a value for a layout or the
[theme](../../glossary.md#theme) to read on the same element. `sf-gap-md` spaces the blocks of the
layout it's worn with, such as `sl-stack` or `sl-columns`. `sf-padding-lg` pads a stack, the sides
of a centred column (`sl-center`), and a box the theme pads, such as a card. On a box that nothing
spaces or pads, the classes change nothing.

## For theme and component authors

**Cascade layers.** The spacing classes are in the `sf-utility`
[cascade layer](../../glossary.md#cascade-layer). A [theme](../../glossary.md#theme) that sets
`--sf-padding` in a [bundle](../../glossary.md#bundle) (a depth's or a size's padding) does it in
`sf-bundle`, an earlier layer, so on the same element `sf-padding-*` wins (cascade-layers.md).

### Layout channels

[Layout channels](../../glossary.md#layout-channel) carry a value from an `sf-` class to an `sl-`
layout class: `sf-gap-md` sets `--sf-gap`, and `sl-stack` on the same element reads it. That's how
an `sf-` class sets a layout's spacing, while what the layout does stays
[fixed CSS](../../glossary.md#fixed-css). Channels look like [tokens](../../glossary.md#token), as
they share the `--sf-` prefix, but they are [custom properties](../../glossary.md#custom-property)
set by classes, not values a [theme](../../glossary.md#theme) sets.

Both channels are registered as not inherited (`@property … inherits: false`, in the fixed CSS),
so a spacing class applies to the element that wears it and nothing inside takes it on: a stack
inside a stack keeps its own gap, and a button inside a spaced row keeps its own.

So a rule that reads a channel can't count on it being set, and gives its own fallback: the layouts
use `gap: var(--sf-gap, var(--sf-spacing-md))`. It goes without one only where an unset value
already means no spacing (`sl-center`'s side padding, `sl-stack`'s padding) and the channel is the
whole value. As part of a larger value (`calc(var(--sf-padding) + 1rem)`), an unset channel drops
the whole value, not just its part, so there it needs a fallback.

A [surface](../../glossary.md#surface)'s own padding goes through `--sf-padding` too (boxes.md,
"Padding goes through --sf-padding"). `sl-stack` reads `--sf-padding` as a default in the lowest
[cascade layer](../../glossary.md#cascade-layer), so padding the theme gives the same box wins; a
centred stack (`sl-center`) is padded only at its sides.
