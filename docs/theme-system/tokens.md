---
kind: spec
for: [theme, component]
---

# Tokens

The [tokens](../glossary.md#token) a [theme](../glossary.md#theme) gives values to: their two
kinds, each colour's [fill](../glossary.md#fill) and [ink](../glossary.md#ink), how colours and
their [alpha](../glossary.md#alpha) are written, and when a token belongs.

Tokens are CSS [custom properties](../glossary.md#custom-property): the values everything else is
drawn from. Each starts `--sf-`, and is one of two kinds, told apart by what separates the parts
of its name:

**Range tokens** (a hyphen before the step): each range is a fixed set of
[scale steps](../glossary.md#scale-step) with one meaning for all of them. The list gives each
range's meaning, its steps, and the classes its steps make.

<!-- begin token list: --sf-text-* --sf-leading-* --sf-tracking-* --sf-weight-* --sf-font-* --sf-spacing-* --sf-radius-* --sf-stroke-* --sf-shadow-* --sf-blur-* --sf-primary-* --sf-surface-* --sf-alpha-* --sf-opacity-* -->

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
--sf-primary-*    The brand colour's shades, from lightest (1) to darkest (9)
                  steps: 1, 2, 3, 4, 5, 6, 7, 8, 9
                  classes: sf-bg-primary-*, sf-color-primary-*, sf-border-primary-*,
                  sf-shadow-color-primary-*
--sf-surface-*    The neutral shades surfaces and lines are drawn from, from the end furthest from
                  the text colour (0) to the end nearest it (9)
                  steps: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
                  classes: sf-bg-surface-*, sf-color-surface-*, sf-border-surface-*,
                  sf-shadow-color-surface-*
--sf-alpha-*      How strongly one colour shows, from faint (1) to nearly solid (9), so a tint or a
                  faint line can be drawn in it
                  steps: 1, 2, 3, 4, 5, 6, 7, 8, 9
                  classes: sf-bg-alpha-*, sf-color-alpha-*, sf-border-alpha-*, sf-shadow-alpha-*
--sf-opacity-*    How see-through a whole element is, its text and pictures included, from barely
                  there (1) to nearly solid (7)
                  steps: 1, 2, 3, 4, 5, 6, 7
                  classes: sf-opacity-*
```

<!-- end token list -->

A [theme](../glossary.md#theme) sets each step's value; which steps a range has is fixed.

**Semantic tokens**: single values, each with a meaning of its own that its name says. A name of
several words joins them with underscores (`--sf-fg_primary`), but for `--sf-shadow-opacity`; a
name of one word stands alone (`--sf-primary`).

<!-- begin token list: --sf-fg_primary --sf-fg_inverted --sf-surface_page --sf-border_color --sf-border_alpha --sf-shadow --sf-shadow-opacity --sf-primary --sf-danger --sf-warning --sf-success --sf-info --sf-primary_ink --sf-danger_ink --sf-warning_ink --sf-success_ink --sf-info_ink --sf-fg_on_primary --sf-fg_on_danger --sf-fg_on_warning --sf-fg_on_success --sf-fg_on_info --sf-spacing_page --sf-width_page --sf-icon_scale -->

```text
--sf-fg_primary       The colour text is drawn in, unless something says otherwise
                      classes: sf-bg-fg_primary, sf-color-fg_primary, sf-border-fg_primary,
                      sf-shadow-color-fg_primary, sf-fg_primary
--sf-fg_inverted      The colour of text on a fill in the text colour, such as a loud plain button
                      classes: sf-bg-fg_inverted, sf-color-fg_inverted, sf-border-fg_inverted,
                      sf-shadow-color-fg_inverted, sf-fg_inverted
--sf-surface_page     The page's own surface, which everything not raised above it sits on
                      classes: sf-bg-surface_page, sf-color-surface_page, sf-border-surface_page,
                      sf-shadow-color-surface_page
--sf-border_color     The colour of lines that only separate things, such as dividers, a card's edge
                      and a table's lines
                      classes: sf-bg-border_color, sf-color-border_color, sf-border-border_color,
                      sf-shadow-color-border_color, sf-border_color
--sf-border_alpha     How strongly those separating lines show
--sf-shadow           The colour shadows are drawn in
                      classes: sf-bg-shadow, sf-color-shadow, sf-border-shadow,
                      sf-shadow-color-shadow
--sf-shadow-opacity   How strongly shadows show
--sf-primary          The primary colour as a fill: what a box in it is painted with, such as a loud
                      button, a tint or an avatar
                      classes: sf-bg-primary, sf-color-primary, sf-border-primary,
                      sf-shadow-color-primary
--sf-danger           The danger colour as a fill: what a box in it is painted with, such as a loud
                      button, a tint or an avatar
                      classes: sf-bg-danger, sf-color-danger, sf-border-danger,
                      sf-shadow-color-danger
--sf-warning          The warning colour as a fill: what a box in it is painted with, such as a loud
                      button, a tint or an avatar
                      classes: sf-bg-warning, sf-color-warning, sf-border-warning,
                      sf-shadow-color-warning
--sf-success          The success colour as a fill: what a box in it is painted with, such as a loud
                      button, a tint or an avatar
                      classes: sf-bg-success, sf-color-success, sf-border-success,
                      sf-shadow-color-success
--sf-info             The info colour as a fill: what a box in it is painted with, such as a loud
                      button, a tint or an avatar
                      classes: sf-bg-info, sf-color-info, sf-border-info, sf-shadow-color-info
--sf-primary_ink      The primary colour's lines and marks on the page, such as the line round a
                      block or field, a tick and a coloured icon
                      classes: sf-bg-primary_ink, sf-color-primary_ink, sf-border-primary_ink,
                      sf-shadow-color-primary_ink
--sf-danger_ink       The danger colour's lines and marks on the page, such as the line round a
                      block or field, a tick and a coloured icon
                      classes: sf-bg-danger_ink, sf-color-danger_ink, sf-border-danger_ink,
                      sf-shadow-color-danger_ink
--sf-warning_ink      The warning colour's lines and marks on the page, such as the line round a
                      block or field, a tick and a coloured icon
                      classes: sf-bg-warning_ink, sf-color-warning_ink, sf-border-warning_ink,
                      sf-shadow-color-warning_ink
--sf-success_ink      The success colour's lines and marks on the page, such as the line round a
                      block or field, a tick and a coloured icon
                      classes: sf-bg-success_ink, sf-color-success_ink, sf-border-success_ink,
                      sf-shadow-color-success_ink
--sf-info_ink         The info colour's lines and marks on the page, such as the line round a block
                      or field, a tick and a coloured icon
                      classes: sf-bg-info_ink, sf-color-info_ink, sf-border-info_ink,
                      sf-shadow-color-info_ink
--sf-fg_on_primary    The colour of text on a solid primary fill
                      classes: sf-bg-fg_on_primary, sf-color-fg_on_primary, sf-border-fg_on_primary,
                      sf-shadow-color-fg_on_primary, sf-fg_on_primary
--sf-fg_on_danger     The colour of text on a solid danger fill
                      classes: sf-bg-fg_on_danger, sf-color-fg_on_danger, sf-border-fg_on_danger,
                      sf-shadow-color-fg_on_danger, sf-fg_on_danger
--sf-fg_on_warning    The colour of text on a solid warning fill
                      classes: sf-bg-fg_on_warning, sf-color-fg_on_warning, sf-border-fg_on_warning,
                      sf-shadow-color-fg_on_warning, sf-fg_on_warning
--sf-fg_on_success    The colour of text on a solid success fill
                      classes: sf-bg-fg_on_success, sf-color-fg_on_success, sf-border-fg_on_success,
                      sf-shadow-color-fg_on_success, sf-fg_on_success
--sf-fg_on_info       The colour of text on a solid info fill
                      classes: sf-bg-fg_on_info, sf-color-fg_on_info, sf-border-fg_on_info,
                      sf-shadow-color-fg_on_info, sf-fg_on_info
--sf-spacing_page     The room between the screen's edges and the page's content
--sf-width_page       The widest the page's content gets
--sf-icon_scale       How big an icon is, as a multiple of the size of the text it sits with
```

<!-- end token list -->

Each [colour role](../glossary.md#colour-role)'s own meaning is its `sf-variant-*` class's.

A [theme](../glossary.md#theme) changes a [token](../glossary.md#token)'s value, and everything
that reads the token follows.

The `fg_on_*` tokens follow their [fill](../glossary.md#fill), not light or dark mode: a theme
picks the text colour for its red, amber and so on once, whichever mode is on. `fg_inverted` is
for a neutral fill (one in the text colour), where flipping with the mode is right. A theme that
changes a colour role sets its `fg_on_*` to match, and its [ink](../glossary.md#ink) where the ink
isn't the fill (below).

## Fill and ink

Each colour has a [**fill**](../glossary.md#fill), which a coloured box is painted with (a
[loud](../glossary.md#loudness) button, a tint, an avatar) and which stays bright, and an
[**ink**](../glossary.md#ink), for lines and marks on the page, such as the line round a
[block](../glossary.md#block) or a field, the code editor's focus edge, a switch's knob, a tick
box, a quote's stripe or a coloured icon. An ink reaches 3:1 against its
[theme](../glossary.md#theme)'s background (WCAG 1.4.11); a bright fill can't, and a fill dark
enough to would make every loud button and tint heavy. "Ink" names the job, not a border: a theme
needn't draw borders at all.

Where an ink isn't its fill, a theme that changes the fill sets the ink too, as it sets
`fg_on_*`: an ink it leaves unset keeps the [root theme](../glossary.md#root-theme)'s value, as
the root theme is always active underneath, and doesn't follow the new fill.

Every colour has an ink: a theme or component author drawing a green or blue line needs one, and
it's the common case for a page builder. A colour with an [alpha](../glossary.md#alpha) of its own
(`--sf-border_color`'s is `--sf-border_alpha`) is drawn at that alpha by its classes, and an alpha
class still changes it.

## Colours and alpha

A colour [token](../glossary.md#token)'s value is its red, green and blue: three numbers separated
by spaces, with no `rgb()` round them:

```css
--sf-primary-5: 178 143 232;
--sf-fg_primary: 38 40 36;
```

The rule that uses it adds `rgb()`, and an [alpha](../glossary.md#alpha) where it wants one:

```css
background: rgb(var(--sf-primary-5)); /* solid */
background: rgb(var(--sf-primary-5) / var(--sf-alpha-3)); /* an alpha step */
background: rgb(var(--sf-primary-5) / calc(var(--sf-alpha-8) / 2)); /* worked out from a step */
```

So one colour token serves every alpha, and the classes add up rather than multiply: a class for
each colour and one for each alpha step, not one for every colour at every alpha.

**An alpha is set where its colour is used.** A component's CSS, a
[bundle](../glossary.md#bundle) and a [theme](../glossary.md#theme)'s own rules for classes all
set a colour's [alpha](../glossary.md#alpha) where they use it, from the `--sf-alpha-*`
[tokens](../glossary.md#token): a step, or a value worked out from one (half a step), as a colour
mix works from the theme's colours; never a number of their own. A tint used in many places,
which a theme should be able to change as one, gets a
[semantic token](../glossary.md#semantic-token) of its own.

Why: a theme built on another changes alpha by setting the alpha steps' values, which a number
written in place of a step doesn't follow.

**Component authors: a class first, then a token named for its use.** A component's author
doesn't use the colour and [alpha](../glossary.md#alpha) classes (page-format.md, "Classes, not
values"). They choose, in this order:

1. A class that says what the element is, such as `sf-depth-1` for a card (classes.md, "The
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
