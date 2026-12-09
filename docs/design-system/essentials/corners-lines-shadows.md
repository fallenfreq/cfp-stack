---
kind: spec
for: [theme, component, content, maintainers]
---

# Corners, lines and shadows

This page covers how a box's edges look: how rounded its corners are, how thick its lines are, the
lines that set it or its children apart, its shadow, and how much it blurs what's behind it.

<!-- begin token list: --sf-radius-* --sf-stroke-* --sf-shadow-* --sf-blur-* -->

```text
--sf-radius-*   How rounded a box's corners are, from not at all (0) to fully rounded ends (full)
                steps: 0, 1, 2, 3, full
                classes: sf-radius-*
--sf-stroke-*   How thick a line is, from thinnest to thickest
                steps: 1, 2, 3
--sf-shadow-*   The shape of a box's shadow, for how far above what's beneath it the box seems, from
                just above (sm) to well above (xl)
                steps: sm, md, lg, xl
                classes: sf-shadow-*
--sf-blur-*     How much a box blurs what's behind it, from a little to more
                steps: sm, md
```

<!-- end token list -->

<!-- begin token list: --sf-shadow --sf-shadow-opacity -->

```text
--sf-shadow           The colour shadows are drawn in
                      classes: sf-bg-shadow, sf-color-shadow, sf-border-shadow,
                      sf-shadow-color-shadow
--sf-shadow-opacity   How strongly shadows show
```

<!-- end token list -->

**Boundary**: sets an element apart from what's around it, on its own sides. The
[theme](../../glossary.md#theme) decides how: a border, or several properties together (a line's
thickness, style and colour, more space). The part after the hyphen names a side, not a
[scale step](../../glossary.md#scale-step).

<!-- begin class list: sf-boundary-top sf-boundary-bottom sf-boundary-left sf-boundary-right sf-boundary-x sf-boundary-y sf-boundary -->

```text
sf-boundary-top      Set apart from what's around it on its top side
sf-boundary-bottom   Set apart from what's around it on its bottom side
sf-boundary-left     Set apart from what's around it on its left side
sf-boundary-right    Set apart from what's around it on its right side
sf-boundary-x        Set apart from what's around it on its left and right sides
sf-boundary-y        Set apart from what's around it on its top and bottom sides
sf-boundary          Set apart from what's around it on every side
```

<!-- end class list -->

**Divide**: sets an element's children apart from each other, worn by the parent. Its rules are
for each child after the first (`> * + *`). `sf-divide-y` goes with `sl-stack`, and `sf-divide-x`
with `sl-cluster` or `sl-columns`. A child hidden at the current width (`sl-hide-below-*`,
`sl-show-below-*`) doesn't count, so lines go only between the children shown: hiding the first
leaves no line at the top (responsive.md, "A hidden block leaves nothing behind").

<!-- begin class list: sf-divide-x sf-divide-y -->

```text
sf-divide-x   Its children are set apart from each other, side by side
sf-divide-y   Its children are set apart from each other, one above another
```

<!-- end class list -->

## Utility — `sf-utility`

```text
sf-radius-3        border-radius:   var(--sf-radius-3)
sf-shadow-md       box-shadow:      var(--sf-shadow-md)
```

## For theme and component authors

A shadow class (`sf-shadow-md`) draws in `rgb(var(--sf-shadow) / var(--sf-shadow-opacity))`
unless told otherwise, both [tokens](../../glossary.md#token) the [theme](../../glossary.md#theme)
sets. Another colour is picked by a class pair, as a background's, text's or border's is:
`sf-shadow-color-*` with `sf-shadow-alpha-*` (in `sf-utility`), through the
[pair property](../../glossary.md#pair-property) `--sf-shadow-color`. A page's own
[inline style](../../glossary.md#inline-style) (`style="--sf-shadow-color: ..."`) sets the same
[custom property](../../glossary.md#custom-property), and beats the classes in every
[cascade layer](../../glossary.md#cascade-layer).

### Pair properties

The shadow family goes through two [pair properties](../../glossary.md#pair-property):
`sf-shadow-<size>` reads `--sf-shadow-color`; `sf-shadow-color-*` sets `--sf-shadow-color` to a
value that itself reads `--sf-shadow-alpha`; and `sf-shadow-alpha-*` sets that. Because
`--sf-shadow-color` is a pair property (not a [part](../../glossary.md#part) only rules write), an
[inline style](../../glossary.md#inline-style) on a page (`style="--sf-shadow-color: ..."`) beats
every [cascade layer](../../glossary.md#cascade-layer).
