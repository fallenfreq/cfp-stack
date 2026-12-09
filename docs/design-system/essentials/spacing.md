---
kind: spec
for: [theme, component, content, maintainers]
---

# Spacing

This page covers the room between and around things: the spacing steps a
[theme](../../glossary.md#theme) sets, the classes that set a box's gap and padding, and how a
layout reads them.

<!-- begin token list: --sf-spacing-* -->

```text
--sf-spacing-*   How much room sits between and around things, from none to the most
                 steps: none, 2xs, xs, sm, md, lg, xl
                 classes: sf-gap-*, sf-padding-*
```

<!-- end token list -->

## Utility — `sf-utility`

```text
sf-gap-md          --sf-gap:        var(--sf-spacing-md)
sf-padding-lg      --sf-padding:    var(--sf-spacing-lg)
```

## For theme and component authors

`sf-gap-*` and `sf-padding-*` set [layout channels](../../glossary.md#layout-channel) (`--sf-gap`,
`--sf-padding`), which the `sl-` layout classes read: that's how an `sf-` class sets a layout's
spacing, while what the layout does stays [fixed CSS](../../glossary.md#fixed-css). They apply only
to the element that wears them (spacing.md, "Layout channels").

### Layout channels

[Layout channels](../../glossary.md#layout-channel) carry a value from an `sf-` class to an `sl-`
layout class: `sf-gap-md` sets `--sf-gap`, and `sl-stack` on the same element reads it. Both
channels are registered as not inherited (`@property … inherits: false`, in the
[fixed CSS](../../glossary.md#fixed-css)'s reset), so a spacing class applies to the element that
wears it and nothing inside takes it on: a stack inside a stack keeps its own gap, and a button
inside a spaced row keeps its own.

Every rule that reads a channel gives its own fallback, or none where an unset value already
means no spacing (`sl-center`'s side padding, `sl-stack`'s padding). The layouts use
`gap: var(--sf-gap, var(--sf-spacing-md))`; chips, tags, statuses and
[counters](../../glossary.md#counter) use `var(--sf-padding, var(--sf-spacing-2xs))`. A rule can
go without one only where the channel is the whole value: as part of a larger value
(`calc(var(--sf-padding) + 1rem)`), an unset channel drops the whole value, not just its part. A
[surface](../../glossary.md#surface)'s padding reads `--sf-padding`, so `sf-size-*` on the same
element changes it. `sl-stack` reads it as a default in the lowest
[cascade layer](../../glossary.md#cascade-layer), so padding the [theme](../../glossary.md#theme)
gives the same box wins; a centred stack (`sl-center`) keeps to its side padding.

Channels look like [tokens](../../glossary.md#token), as they share the `--sf-` prefix, but they are
[custom properties](../../glossary.md#custom-property) set by classes, not values a theme sets.
