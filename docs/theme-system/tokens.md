---
kind: spec
for: [theme, component]
---

# Tokens

Tokens are CSS custom properties — the raw values everything else draws from. All system
tokens are prefixed `--sf-`. Two kinds, distinguished by separator:

**Range tokens** (hyphen): a fixed scale of slots.

```text
--sf-text-*       font size        (xs..9xl)
--sf-spacing-*    spacing scale    (none, xs..xl)
--sf-leading-*    line height      (none, tight, snug, normal, relaxed, loose)
--sf-tracking-*   letter spacing   (tight, normal, wide)
--sf-shadow-*     shadow elevation (sm..xl)
--sf-blur-*       backdrop blur    (sm, md; the root theme's scrim takes md)
--sf-primary-*    primary palette  (1..9)
--sf-surface-*    neutral range    (0..9; 0 the end away from the text)
--sf-alpha-*      channel-tint alpha values     (1..9)
--sf-opacity-*    element-wide opacity values   (1..9)
--sf-weight-*     font weight      (1..4)
--sf-radius-*     border radius    (0..3)
--sf-stroke-*     border/outline width  (1..3)
--sf-font-*       font family      (1, 2, 3, mono)
```

A theme sets the values; the slot set itself is fixed.

**Semantic tokens**: single shared values with a named meaning. Composite names use
underscores (`--sf-fg_primary`); single-word names don't (`--sf-primary`).

```text
--sf-fg_primary      default foreground
--sf-fg_inverted     foreground on brand/inverse surfaces
--sf-primary         brand colour: its fill, a step of the brand scale
--sf-danger          danger colour role (sf-variant-danger): its fill
--sf-warning         warning colour role (sf-variant-warning): its fill
--sf-success         success colour role (sf-variant-success): its fill
--sf-info            info colour role (sf-variant-info): its fill
--sf-primary_ink     the brand's ink: lines, focus edges, marks
--sf-danger_ink      danger's ink (an error's line)
--sf-warning_ink     warning's ink
--sf-success_ink     success's ink
--sf-info_ink        info's ink
--sf-fg_on_primary   text on a solid primary fill (loud primary/featured, a switch knob)
--sf-fg_on_danger    text on a solid danger fill
--sf-fg_on_warning   text on a solid warning fill
--sf-fg_on_success   text on a solid success fill
--sf-fg_on_info      text on a solid info fill
--sf-border_color    border colour (the root theme points it at the text colour)
--sf-border_alpha    border strength: a border is its colour at this (root theme: light 0.16, dark 0.12)
--sf-surface_page    the page's surface, read by what isn't on a depth (light 2, dark 1)
--sf-shadow          shadow colour
--sf-spacing_page    page margin: room at the screen's edges and around the header and footer
--sf-icon_scale      how many times its text's size an icon is drawn, in its text's room
```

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
(owner, 2026-11-28). A colour with a strength beside it (`--sf-border_alpha` beside
`--sf-border_color`) is offered at that strength, which a strength class still changes.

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
