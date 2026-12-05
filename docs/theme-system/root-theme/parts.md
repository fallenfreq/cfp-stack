---
kind: root-theme
for: [theme, maintainers]
---

# Parts

The root theme's own `--sfx-` parts, which a theme built on it follows. The app's fixed CSS
reads three of them from any root theme (custom-properties.md, "Parts the app reads").

| Kind        | Example                                       | Set by                                               | Read by                                     |
| ----------- | --------------------------------------------- | ---------------------------------------------------- | ------------------------------------------- |
| Bridge      | `--sfx-surface-color`, `--sfx-depth-shadow`   | Bundle rule                                          | Higher-layer rule                           |
| Line part   | `--sfx-line-width`, `--sfx-line-color`        | The class whose meaning it carries; never inherited  | Each class that draws the line              |
| Fill part   | `--sfx-fill-color`, `--sfx-fill-border-color` | The class that gives a box its fill; never inherited | Each surface and context                    |
| Text part   | `--sfx-text-color`, `--sfx-text-alpha`        | A colour or a fill; quiet and hover; never inherited | A fill's words; picked, current, loud hover |
| Text step   | `--sfx-text-step`                             | Hover and pressed; inherited                         | Each colour's words                         |
| Colour part | `--sfx-tint-color`, `--sfx-ink-color`         | A colour (`sf-variant-*`); never inherited           | Current and picked                          |

## Bridges

Rule-to-rule contract when a context/state/utility rule needs a value a bundle owns.
The bundle publishes it as `--sfx-*` alongside its main declaration; the higher-priority
layer reads it. Neither theme authors nor content authors touch these.

| Variable              | Set by       | Read by                                                                                                            |
| --------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------ |
| `--sfx-surface-color` | `sf-depth-*` | `sf-is-overlay`; a pinned element with content passing under it; the focus ring past a line; a picked swatch's dot |
| `--sfx-depth-radius`  | `sf-depth-*` | `sf-is-edge-*` compounds                                                                                           |
| `--sfx-depth-shadow`  | `sf-depth-*` | `sf-is-overlay` × loudness × variant                                                                               |

Two authoring rules keep the surface honest:

- **Publishing** — when writing a bundle rule, publish any value a consumer might
  plausibly want to read as `--sfx-*` alongside the main declaration. Cheap to add
  up-front; awkward to add retroactively once themes have shipped without it.
- **Reading** — consumers reach for the bridge with a CSS-level fallback,
  `var(--sfx-X, safe-default)`. If a theme drops the property from the bundle (and
  therefore stops publishing the bridge), the consumer degrades to the fallback
  rather than picking up a stale value.

The alternative — hardcoding the underlying token (`var(--sf-radius-2)`) or writing
per-bundle compound rules — couples the consumer to the current theme's choice and
breaks under any theme that expresses the bundle differently.

## Line parts

The line round an element (an outline, so it moves nothing) says several things at once, each
with one part of it, so no combination hides another:

| Part      | Says                                                                                                               | Passed by                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| Colour    | the danger ink an error, warning ink a warning, else the brand ink                                                 | `sf-is-error`, `sf-is-warning`              |
| Dashes    | dashed an error, dotted a warning, else solid                                                                      | `sf-is-error`, `sf-is-warning`              |
| Thickness | thick (`--sf-stroke-3`) targeted, else thin (`--sf-stroke-2`)                                                      | `sf-on-targeted`                            |
| Strength  | half see-through targeted, else full                                                                               | `sf-on-targeted`                            |
| Gap       | a gap (`--sf-stroke-2`) round a swatch; wholly inside an error or warning, over the edge; else none: over the edge | `sf-swatch`, `sf-is-error`, `sf-is-warning` |

Each class passes its part (`--sfx-line-color`, `--sfx-line-style`, `--sfx-line-width`,
`--sfx-line-alpha`, `--sfx-line-gap`), and each class that means something about the line also
draws it, from all the parts there, with the defaults above (a colour swatch draws it faint while
hovered, a hint). Every one draws the same line, so it
doesn't matter which rule wins, and no other combination needs its own rule. A swatch that can be
pressed keeps a margin as wide as its gap, all round, so set the smallest spacing apart its
line and focus stay off the next one; a colour shown inside a button has none, so it
doesn't grow the button. The dashes repeat the colour on purpose, so a warning doesn't
rest on colour alone.

Why: an error or warning is full strength, so it reaches 3:1 wherever it is (half see-through,
2.0–2.5:1).
Wide and faint is what says "targeted", in whatever colour the line has: a targeted block with an
error keeps its dashes and colour. A targeted line is a hint, so it isn't held to 3:1: the
warnings count, "Next warning" and the node path show the same.
The line lies over the element's 1px edge (just inside its box where it has none), so its
neighbours 4px away stay clear. The edge isn't changed, but a field's under an error or warning:
under a faint line it shows as a thinner, lighter line, which reads fine, and a Card's, a
divider's or an author's border is never hidden. A swatch alone keeps a gap, so the line doesn't meet its
colour. The line is an outline, not a thicker coloured border, because a border is part of the
box's size: thickening it would move the page, and most blocks have none to colour.

The parts are registered as not inherited (`@property`, in the fixed reset), like the layout
channels: a targeted box doesn't thicken the lines inside it.

**A state changes no edge but a field's.** An error or warning shows with the line only, as
colouring the element's edge as well would show two lines. A field's own
edge goes clear under it, keeping its width, so nothing moves. Fields show focus as everything
else does, but while typed into (below).

**Keyboard focus** is a 2px ring in the text colour, as the brand colour falls short of 3:1 on
white, and the text colour reads on any theme's page. With no line it is the
element default outline. A line would replace that, so each class that draws the line also draws
the ring with focus, as a shadow reaching just past the line: the line stays
where it is, and focus and every part of the line show together. A shadow can't leave a hole, so
under the line it takes the colour of the surface the element sits on (`--sfx-surface-color`):
a dashed or faint line's gaps look as they do unfocused. On a fill that isn't a surface (a loud
button, a hover tint), or round an element that is itself one, the gaps show that surface instead:
1px, an accepted limit. The element's own shadow gives
way while it's focused. Focus on an element whose only line is an error or warning is drawn in
the context layer, so a higher-ranked shadow there (an `sf-shadow-*` utility, `sf-is-overlay`
compounds) shows instead of the ring. A dropdown is no different: with focus alone it shows the
outline, with an error the dashed line and the ring outside it. A field typed into shows its
cursor instead (below). In
forced colours (Windows high contrast) the ring isn't drawn, but the line is, in the person's
highlight colour while focused; on and picked draw their own (docs/theme-system/high-contrast.md).

The ring's strength is a part, `--sfx-ring-alpha` (full when unset), which both rings read: the
element default outline and the shadow past a line. A look that shows focus another way sets it to
0, never `outline`, which is also an error's line. Strength, not width: forced colours draws a
see-through outline in its own colour, so focus still shows there, but no outline 0 wide. It is
registered as not inherited, like the line's parts.

**A field typed into shows focus with its cursor** (`input` and `textarea` with `sf-field`): no ring, its strength set to 0. Browsers show focus (`:focus-visible`) on such a field
clicked as well as tabbed to, unlike a button, so the ring made a click look like Tab, which most
sites don't. The browser's own cursor is the mark: the W3C's guidance names it a text field's focus
mark (Understanding 2.4.7, its examples; 1.4.11, its text input figure), so its colour is never
restyled. A dropdown has no cursor, so it keeps the ring, which a click doesn't show. Forced colours
still draws the outline. A quiet field's words are at full strength while it's typed in, contained
or not, as they're what's being written; the rule names quiet, so it's in
quiet's layer and wins.

**A contained field shows focus as a field** (`sf-field sf-is-contained sf-on-focus`): while it's
typed in, it takes a tint of its words' colour at the theme's second see-through step (20%), with
no ring, and full-strength words as any quiet field does. Under the pointer it has the first step
(10%), so both go towards its words and typing is the stronger. A tint of its words shows on any
surface, the page's own included, so the theme needn't know what the box is and the editor's top
bar can be the page's colour, where the page's colour at half strength goes the other way from
hover and vanishes on the page. It has no edge, as nothing contained has one. At rest it reads as a
title (the editor's page name). It stays contained while typed in, as it still is, so the look is
the theme's rule, not classes taken off. Its ring's strength is set to 0, so an error's line stays.
The rule is a state one (`sf-on-focus`), so the hover tint doesn't take its place while typing.

## Fill parts

A box's fill is what it has for its loudness or kind (a loud button, a tinted danger box) or a
mark's own colour (an avatar, a badge). Its surface is what it's made of (a depth's surface, a
field, an ordinary button's faint tint). A context (`sf-is-overlay`, `sf-is-contained`, a pinned
cell) changes the surface, never the fill. A context is a later layer than a fill, so otherwise
it would wipe out a loud label's fill when it floated, and every fill when contained.

The fill is a part, as the line's are. The class that gives a box its fill passes
`--sfx-fill-color` and draws `background: var(--sfx-fill-color)`; a tint also passes
`--sfx-fill-border-color` and draws its border from it. Each surface and context draws
`var(--sfx-fill-color, <its own>)`, so whichever rule wins draws the same fill, and a fill
beats a surface on the same box. Both parts hold a whole colour and are registered as not
inherited: a box inside a loud one doesn't take its fill.

A theme changes a fill by setting its part, never `background`:

- On the selector the root theme draws the fill with, or a stronger one: a weaker selector
  loses to the root's (specificity counts before a theme's scope).
- A fill the root theme doesn't have passes the part and draws from it.
- A surface or context background of its own draws `var(--sfx-fill-color, <its own>)`, and a
  context's border `var(--sfx-fill-border-color, <its own>)`, or it paints over a fill.
- Hover and press paint over the fill with the root's colours (`sf-state`, a later layer), so
  a theme restyles them too.
- Being on (`sf-on-current`) draws its tint as `var(--sfx-fill-color, <the tint>)`, so a box
  with a fill keeps it while on, as with a context. The tint is its
  colour's, made as a tinted box's, and its edge is the colour's ink: each colour passes both as
  parts (`--sfx-tint-color`, `--sfx-ink-color`), the brand's when there are none. A box with a
  fill keeps its fill's edge too, and shows it's on by a glow round it in its colour's ink, drawn
  by its `::before`, which takes the ink part from the box. Picked (`sf-on-selected`) looks the
  same; a swatch, whose colour hides a tint, shows it its own way.

## Text parts

A box's words say three things, each a part, as the line's and the fill's do:

| Part                          | Says                                                                           | Passed by                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Colour (`--sfx-text-color`)   | what the words are: a colour's words (an icon's: its ink), or those for a fill | each colour (`sf-variant-*`); each fill                                           |
| Strength (`--sfx-text-alpha`) | how strong: quiet, or full when hovered or a quiet field typed in              | `sf-loudness-1`, `sf-on-hover`, an `input` or `textarea` with `sf-field` typed in |
| Step (`--sfx-text-step`)      | how far a colour's words step towards the text colour                          | `sf-on-hover`, `sf-on-active`                                                     |

A fill is a loud button, chip, tag, status or counter, a loud colour, an avatar or the switch's
knob; it passes its `fg_on_*` (or `fg_inverted`). A fill draws its words at the strength passed; a
colour draws its words, and its icon, at full strength, so quiet doesn't fade a colour. A field's hint (its placeholder) isn't its words: the text colour at quiet
words' 70%, read by neither part, so hover doesn't brighten it, and italic, so it reads as
nothing entered yet beside quiet words of the same strength, the editor's "Untitled" too.

Quiet is dimmed, never past what can be read: quiet words reach 4.5:1 and a quiet icon or the drag
handle 3:1 on the page, a bar, a menu and a modal. Picked and current read the colour, `var(--sfx-text-color, <the brand's words>)`: a coloured
thing keeps its colour and a loud one its fill's words, one rule each; each says it again
with hover, or the loud hover rule below would win on a loud link that is on. Under the pointer a loud
thing turns dark, so its words are its fill's, or light where it has no fill of its own (an
author's loud link).

Why: hover passes full strength and a step, and leaves the colour: a warning stays amber under the
pointer, a step towards the text colour, on a tint in its colour. Resetting the words to the text
around it (`color: inherit`, to undo quiet) would take every colour's away, so picked, current and
hover would each need a rule per colour to put it back. Picked reads the colour, so its words
don't beat a loud fill's (violet on lilac, 2.72:1).

Limits, none in the app: a plain loud button that is on doesn't darken under the pointer; a quiet
coloured avatar's words are at quiet's strength on its fill.

A theme changes words by setting the part, never `color`, as with fills. The colour and strength
are registered as not inherited: a box inside a red or a quiet one doesn't take its words. The
step isn't registered, so it passes down: a coloured count inside a button under the pointer
steps with the button's words.
