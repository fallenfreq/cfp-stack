---
kind: spec
for: [theme, component]
---

# Tokens

The [tokens](../glossary.md#token) a [theme](../glossary.md#theme) gives values to: their two
kinds, each colour's [fill](../glossary.md#fill) and [ink](../glossary.md#ink), how colours and
their [alpha](../glossary.md#alpha) are written, and when a token belongs.

<!-- begin token list: --sf-text-* --sf-leading-* --sf-tracking-* --sf-weight-* --sf-font-* --sf-spacing-* --sf-radius-* --sf-stroke-* --sf-shadow-* --sf-blur-* -->

```text
--sf-text-*       How big text is, from smallest to largest
                  steps: xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl, 7xl, 8xl, 9xl
                  classes: sf-text-*
--sf-leading-*    How far apart the lines of a paragraph sit, from tightest to loosest
                  steps: none, tight, snug, normal, relaxed, loose
                  classes: sf-leading-*
--sf-tracking-*   How far apart letters sit, closer or wider than the font's own spacing
                  steps: tight, normal, wide
                  classes: sf-tracking-*
--sf-weight-*     How heavy text is, from lightest to heaviest
                  steps: 1, 2, 3, 4
                  classes: sf-weight-*
--sf-font-*       The theme's typefaces: 1 for the page's text, 2 and 3 for the theme to use where
                  it wants, mono for code
                  steps: 1, 2, 3, mono
                  classes: sf-font-*
--sf-spacing-*    How much room sits between and around things, from none to the most
                  steps: none, 2xs, xs, sm, md, lg, xl
                  classes: sf-gap-*, sf-padding-*
--sf-radius-*     How rounded a box's corners are, from not at all (0) to fully rounded ends (full)
                  steps: 0, 1, 2, 3, full
                  classes: sf-radius-*
--sf-stroke-*     How thick a line is, from thinnest to thickest
                  steps: 1, 2, 3
--sf-shadow-*     The shape of a box's shadow, for how far above what's beneath it the box seems,
                  from just above (sm) to well above (xl)
                  steps: sm, md, lg, xl
                  classes: sf-shadow-*
--sf-blur-*       How much a box blurs what's behind it, from a little to more
                  steps: sm, md
```

<!-- end token list -->

<!-- begin token list: --sf-shadow --sf-shadow-opacity --sf-icon_scale -->

```text
--sf-shadow           The colour shadows are drawn in
                      classes: sf-bg-shadow, sf-color-shadow, sf-border-shadow,
                      sf-shadow-color-shadow
--sf-shadow-opacity   How strongly shadows show
--sf-icon_scale       How big an icon is, as a multiple of the size of the text it sits with
```

<!-- end token list -->

**Component authors: a class first, then a token named for its use.** A component's author
doesn't use the colour and [alpha](../glossary.md#alpha) classes (page-format.md, "Classes, not
values"). They choose, in this order:

1. A class that says what the element is, such as `sf-depth-1` for a card (naming.md, "The
   vocabulary is the contract; the CSS properties a class sets are the theme's choice").
2. In the component's own CSS, a [token](../glossary.md#token) named for its use, such as
   `--sf-border_color` for a dividing line.
3. Only if no such token fits, a step of a range, such as `--sf-primary-3`.

Why: so the component still looks right when the theme changes. Each theme decides how a card or a
dividing line looks; a range step is only a value, and it may not suit another theme.

## When a token belongs

Three rules:

**Used in more than one place.** A [token](../glossary.md#token) earns its place only if its value
is used in more than one place. A token used by one class only is a step in between for nothing:
the class uses the value the token points to instead.

- `--sf-shadow` ✓: every shadow reads it
- `--sf-card-radius` ✗ if only `.sf-card` uses it: use `var(--sf-radius-2)` directly

**Aliases only for theme-level decisions.** A [semantic token](../glossary.md#semantic-token)
that only points at a [scale step](../glossary.md#scale-step) is right only when it stands for a
choice the [theme](../glossary.md#theme) makes: `--sf-primary` pointing at a step of
`--sf-primary-*` is, as the theme decides which step of its scale is the brand.
`--sf-alpha-subtle` pointing at `--sf-alpha-3` isn't: "subtle" is an opinion about styling, not a
choice the theme makes. Use the scale step itself.

**Compose before naming.** If a value can be built where it's used from
[tokens](../glossary.md#token) that exist
(`var(--sf-stroke-1) solid rgb(var(--sf-border_color) / var(--sf-border_alpha))`), build it
there: a new token for the whole value earns its place only when a
[theme](../glossary.md#theme) would plausibly change the whole value as one, not just its parts.
