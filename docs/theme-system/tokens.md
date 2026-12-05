---
kind: spec
for: [theme, component]
---

# Tokens

Tokens are CSS custom properties — the raw values everything else draws from. All system
tokens are prefixed `--sf-`. Two kinds, distinguished by separator:

**Range tokens** (hyphen): a fixed scale of steps, each range with one meaning for all its steps,
and the classes its steps make.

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
--sf-opacity-*    How see-through a whole element is, its words and pictures included, from barely
                  there (1) to nearly solid (7)
                  steps: 1, 2, 3, 4, 5, 6, 7
                  classes: sf-opacity-*
```

<!-- end token list -->

A theme sets the values; the steps are fixed.

**Semantic tokens**: single shared values with a named meaning. Composite names use
underscores (`--sf-fg_primary`); single-word names don't (`--sf-primary`).

<!-- begin token list: --sf-fg_primary --sf-fg_inverted --sf-surface_page --sf-border_color --sf-border_alpha --sf-shadow --sf-shadow-opacity --sf-primary --sf-danger --sf-warning --sf-success --sf-info --sf-primary_ink --sf-danger_ink --sf-warning_ink --sf-success_ink --sf-info_ink --sf-fg_on_primary --sf-fg_on_danger --sf-fg_on_warning --sf-fg_on_success --sf-fg_on_info --sf-spacing_page --sf-width_page --sf-icon_scale -->

```text
--sf-fg_primary       The colour words are drawn in, unless something says otherwise
                      classes: sf-bg-fg_primary, sf-color-fg_primary, sf-border-fg_primary,
                      sf-shadow-color-fg_primary, sf-fg_primary
--sf-fg_inverted      The colour of words on a fill in the text colour, such as a loud plain button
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
--sf-fg_on_primary    The colour of words on a solid primary fill
                      classes: sf-bg-fg_on_primary, sf-color-fg_on_primary, sf-border-fg_on_primary,
                      sf-shadow-color-fg_on_primary, sf-fg_on_primary
--sf-fg_on_danger     The colour of words on a solid danger fill
                      classes: sf-bg-fg_on_danger, sf-color-fg_on_danger, sf-border-fg_on_danger,
                      sf-shadow-color-fg_on_danger, sf-fg_on_danger
--sf-fg_on_warning    The colour of words on a solid warning fill
                      classes: sf-bg-fg_on_warning, sf-color-fg_on_warning, sf-border-fg_on_warning,
                      sf-shadow-color-fg_on_warning, sf-fg_on_warning
--sf-fg_on_success    The colour of words on a solid success fill
                      classes: sf-bg-fg_on_success, sf-color-fg_on_success, sf-border-fg_on_success,
                      sf-shadow-color-fg_on_success, sf-fg_on_success
--sf-fg_on_info       The colour of words on a solid info fill
                      classes: sf-bg-fg_on_info, sf-color-fg_on_info, sf-border-fg_on_info,
                      sf-shadow-color-fg_on_info, sf-fg_on_info
--sf-spacing_page     The room between the screen's edges and the page's content
--sf-width_page       The widest the page's content gets
--sf-icon_scale       How big an icon is, as a multiple of the size of the words it sits with
```

<!-- end token list -->

Each colour role's own meaning is its `sf-variant-*` class's.

A theme changes the value; every reference picks it up.

`fg_on_*` follow the fill, not light or dark mode: a theme picks the text for its red,
amber and so on once, whichever mode is on. `fg_inverted` is for neutral fills (a fill
in the text colour), where flipping with the mode is right. A theme that changes a colour
role sets its `fg_on_*` to match, and its ink where the ink isn't the fill (below).

## Fill and ink

Each colour has a **fill**, which paints a surface (a loud button, a tint, an avatar) and stays
bright, and an **ink**, which draws on the page: the line round a block or a field, the code box's
focus edge, the switch's knob, a tick box, a quote's stripe, a coloured icon (owner, 2026-11-24). An ink reaches 3:1 on its theme's
background (WCAG 1.4.11); a bright fill can't, and a fill dark enough to would make every loud
button and tint heavy. "Ink" names the job, not a border: a theme needn't draw borders at all.

Where an ink equals its fill, the root theme points it at the fill, so a theme that changes the
fill moves the ink with it. Where they differ, a theme that changes the fill sets the ink too, as
it sets `fg_on_*`; the root theme is always active, so an unset ink can't fall back to anything.
Pointing works because the theme class sits on `<html>` with `:root`, so `var()` resolves with
the active theme's values.

Every colour has an ink: a theme or component author drawing a green or blue line needs one, and
it's the common case for a builder (owner, 2026-11-24). Every colour is offered in the colour tools by its own name, one that
points at another included (the brand, the inks, the page's surface, the border colour), with
classes that read it, so an author's choice follows a theme that points it elsewhere later
(owner, 2026-11-28). A colour with a strength of its own (`--sf-border_color`'s is
`--sf-border_alpha`) is offered at that strength, which a strength class still changes.

## Colours and alpha

Colours are stored as RGB triplets — three space-separated values, no `rgb()` wrapper:

```css
--sf-primary-5: 178 143 232;
--sf-fg_primary: 38 40 36;
```

Composed at the use site:

```css
background: rgb(var(--sf-primary-5)); /* solid */
background: rgb(var(--sf-primary-5) / 0.5); /* literal */
background: rgb(var(--sf-primary-5) / var(--sf-alpha-3)); /* range token */
```

One colour token serves all opacities — the class count stays linear instead of
multiplicative.

**Use-site composition is the rule for the design system.** Component CSS, bundles, and
theme overrides all compose opacity at the use site against `--sf-alpha-N` tokens.
Recurring tinted values that warrant theme tracking get their own semantic token.

**Picker-driven colour picks land in the class layer, not inline.** A picker UI emits a
class pair (`sf-bg-primary-5` + `sf-bg-alpha-3`) so cascade specificity stays well-behaved
— inline style outranks every layer, which would block state classes (`sf-on-hover`,
etc.) from overriding the picked colour. The class pair works because the colour utility
sets a runtime modifier var (`--sf-bg-alpha`) reset to `1`, and the alpha class overrides
it. The reset is required to fence the cascade against itself.

This pattern applies uniformly to every picker-driven colour surface: `sf-{bg|color|border|shadow-color}-*`
palette utilities and their `sf-{bg|color|border|shadow}-alpha-*` siblings. Component
authors don't reach for it — they pick the colour token whose value already encodes the
opacity they want, or compose at the use site. Bundles paint solid and don't participate.

## When a token belongs

Three rules:

**Used in more than one place.** A token earns its place only if its value is used in more
than one place. A token used in exactly one class is an indirection — replace it with the
primitive it points to.

- `--sf-shadow` ✓ — every shadow references it
- `--sf-card-radius` ✗ if it only appears in `.sf-card`; use `var(--sf-radius-2)` directly

**Aliases only for theme-level decisions.** A semantic alias over a scale step is
legitimate only when it represents a theme-level choice. `--sf-primary` = `--sf-primary-4`
is valid because the theme decides which palette step is the brand. `--sf-alpha-subtle` =
`--sf-alpha-3` is not — "subtle" is a styling opinion, not a theme decision. Use the
scale step directly.

**Compose before naming.** If a value can be built at the use site from existing tokens
(`var(--sf-stroke-1) solid rgb(var(--sf-border_color) / var(--sf-border_alpha))`), do that — a new composed token
earns its place only when themes would plausibly override the whole treatment as a unit,
not just its parts.
