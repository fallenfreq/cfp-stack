---
kind: root-theme
for: [theme, maintainers]
---

# Our root theme's parts

The [root theme](../../../glossary.md#root-theme)'s own `--sfx-` [parts](../../../glossary.md#part),
which a [theme](../../../glossary.md#theme) built on it follows. The app's
[fixed CSS](../../../glossary.md#fixed-css) reads three of them from any root theme
(docs/design-system/themes/README.md, "Parts the app reads").

| Kind                                  | Example                                       | Set by                                                                                | Read by                                                                                                                |
| ------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| [Bridge](../../../glossary.md#bridge) | `--sfx-surface-color`, `--sfx-depth-shadow`   | A [bundle](../../../glossary.md#bundle)'s rule                                        | A rule in a later [cascade layer](../../../glossary.md#cascade-layer)                                                  |
| Line part                             | `--sfx-line-width`, `--sfx-line-color`        | The class whose meaning it carries; never inherited                                   | Each class that draws the line                                                                                         |
| Fill part                             | `--sfx-fill-color`, `--sfx-fill-border-color` | The class that gives a box its [fill](../../../glossary.md#fill); never inherited     | Each [surface](../../../glossary.md#surface) and [context class](../../../glossary.md#context-class)                   |
| Text part                             | `--sfx-text-color`, `--sfx-text-alpha`        | A colour or a fill; [quiet](../../../glossary.md#loudness) and hover; never inherited | A fill's text; [selected](../../../glossary.md#selected), [current](../../../glossary.md#current), hover on a loud box |
| Text step                             | `--sfx-text-step`                             | Hover and pressed; inherited                                                          | Each colour's text                                                                                                     |
| Colour part                           | `--sfx-tint-color`, `--sfx-ink-color`         | A colour (`sf-variant-*`); never inherited                                            | Current and selected                                                                                                   |

## Bridges

A [bridge](../../../glossary.md#bridge) carries a value from one rule to another: a
[bundle](../../../glossary.md#bundle) sets it as an `--sfx-` [part](../../../glossary.md#part)
beside the property it belongs to, and a context, state or utility rule in a later
[cascade layer](../../../glossary.md#cascade-layer) that needs the value reads it. Neither theme
authors nor content authors touch these.

| Part                  | Set by       | Read by                                                                                                                                             |
| --------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--sfx-surface-color` | `sf-depth-*` | `sf-is-overlay`; a [pinned](../../../glossary.md#pinned) element with content passing under it; the focus ring past a line; a selected swatch's dot |
| `--sfx-depth-radius`  | `sf-depth-*` | [Compound selectors](../../../glossary.md#compound-selector) of `sf-is-edge-*` classes                                                              |
| `--sfx-depth-shadow`  | `sf-depth-*` | `sf-is-overlay` with `sf-loudness-2` and a [variant](../../../glossary.md#variant)                                                                  |

Two rules for writing them:

- **Setting**: when writing a [bundle](../../../glossary.md#bundle)'s rule, set any value a later
  rule might plausibly want to read as an `--sfx-` part beside the property itself. Cheap to add
  at the start; awkward to add once themes have shipped without it.
- **Reading**: a rule reading a [bridge](../../../glossary.md#bridge) gives a fallback in CSS,
  `var(--sfx-name, safe-default)`, for a box with no [surface](../../../glossary.md#surface) around
  it; a bridge is inherited, so a box reads the nearest surface's. A
  [theme](../../../glossary.md#theme) built on the [root theme](../../../glossary.md#root-theme)
  that changes a [bundle](../../../glossary.md#bundle)'s property sets its bridge too: the root
  theme's rules always set it, so otherwise readers get the root theme's value.

Why: reading the [token](../../../glossary.md#token) beneath instead (`var(--sf-radius-2)`), or
writing [compound selectors](../../../glossary.md#compound-selector) for each bundle, ties the
reader to the current theme's choice, and breaks under any theme that draws the bundle another way.

## Line parts

The line round an element (an outline, so it moves nothing) says several things at once, each
through a [part](../../../glossary.md#part) of its own, so no combination hides another:

| Part                                | Says                                                                                                                                            | Set by                                      |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Colour                              | the danger [ink](../../../glossary.md#ink) for an error, the warning ink for a warning, else the brand ink                                      | `sf-is-error`, `sf-is-warning`              |
| Dashes                              | dashed for an error, dotted for a warning, else solid                                                                                           | `sf-is-error`, `sf-is-warning`              |
| Thickness                           | thick (`--sf-stroke-3`) when [targeted](../../../glossary.md#targeted), else thin (`--sf-stroke-2`)                                             | `sf-on-targeted`                            |
| [Alpha](../../../glossary.md#alpha) | half (`--sf-alpha-5`) when targeted, else full                                                                                                  | `sf-on-targeted`                            |
| Gap                                 | a gap (`--sf-stroke-2`) round a swatch; for an error or warning, the line lies wholly inside the box, over its edge; else no gap: over the edge | `sf-swatch`, `sf-is-error`, `sf-is-warning` |

Each class sets its part (`--sfx-line-color`, `--sfx-line-style`, `--sfx-line-width`,
`--sfx-line-alpha`, `--sfx-line-gap`), and each class that means something about the line also
draws it, from all the parts there, with the defaults above (a colour swatch draws it faint while
hovered, a hint). Every one draws the same line, so it doesn't matter which rule wins, and no other
combination needs its own rule. The gap is the line's
[outline offset](../../../glossary.md#outline-offset). A swatch that can be pressed keeps a margin
as wide as its gap, all round, so even set the smallest spacing apart, its line and focus stay off
the next one; a colour shown inside a button has none, so it doesn't grow the button. The dashes
repeat the colour on purpose, so a warning doesn't rest on colour alone.

Why: an error or warning is at full alpha, so it reaches 3:1 wherever it is (at half alpha,
2.0–2.5:1).
Wide and faint is what says "targeted", in whatever colour the line has: a targeted
[block](../../../glossary.md#block) with an error keeps its dashes and colour. A targeted line is a
hint, so it isn't held to 3:1: the warnings count, "Next warning" and the
[breadcrumbs](../../../glossary.md#breadcrumbs) show the same.
The line lies over the element's 1px edge (just inside its box where it has none), so its
neighbours 4px away stay clear. The edge isn't changed, except a field's under an error or warning:
under a faint line it shows as a thinner, lighter line, which reads fine, and a Card's, a divider's
or an author's border is never hidden. A swatch alone keeps a gap, so the line doesn't meet its
colour. The line is an outline, not a thicker coloured border, because a border is part of the
box's size: thickening it would move the page, and most blocks have none to colour.

The parts are registered as not inherited (`@property`, in the fixed reset), like the
[layout channels](../../../glossary.md#layout-channel): a targeted box doesn't thicken the lines
inside it.

**A state changes no edge but a field's.** An error or warning shows with the line only, as
colouring the element's edge as well would show two lines. A field's own edge goes clear under it,
keeping its width, so nothing moves. Fields show focus as everything else does, except while typed
into (below).

**Keyboard focus** is a 2px ring in the text colour, as the brand colour falls short of 3:1 on
white, and the text colour reads on any [theme](../../../glossary.md#theme)'s page. With no line it
is the element's default outline. A line would replace that, so each class that draws the line also
draws the ring with focus, as a shadow reaching just past the line: the line stays where it is, and
focus and every [part](../../../glossary.md#part) of the line show together. A shadow can't leave a
hole, so under the line it takes the colour of the [surface](../../../glossary.md#surface) the
element sits on (`--sfx-surface-color`): a dashed or faint line's gaps look as they do unfocused. On
a [fill](../../../glossary.md#fill) that isn't a surface (a [loud](../../../glossary.md#loudness)
button, a hover tint), or round an element that is itself one, the gaps show that surface instead:
1px, an accepted limit. The element's own shadow gives way while it's focused. Focus on an element
whose only line is an error or warning is drawn in the context layer, so a shadow that outranks it
there (an `sf-shadow-*` utility, a [compound selector](../../../glossary.md#compound-selector) with
`sf-is-overlay`) shows instead of the ring. A dropdown is no different: with focus alone it shows
the outline, with an error the dashed line and the ring outside it. A field typed into shows its
cursor instead (below). In [high contrast](../../../glossary.md#high-contrast) (CSS's forced
colours) the ring isn't drawn, but the line is, in the person's highlight colour while focused;
current and selected draw their own (docs/design-system/themes/README.md, "High contrast").

The ring's [alpha](../../../glossary.md#alpha) is a part, `--sfx-ring-alpha` (full when unset),
which both rings read: the element's default outline and the shadow past a line. A look that shows
focus another way sets it to 0, never `outline`, which is also an error's line. Alpha, not width:
high contrast draws a transparent outline in its own colour, so focus still shows there, but no
outline 0 wide. It is registered as not inherited, like the line's parts.

**A field typed into shows focus with its cursor** (`input` and `textarea` with `sf-field`): no
ring, its [alpha](../../../glossary.md#alpha) set to 0. Browsers show focus (`:focus-visible`) on
such a field clicked as well as tabbed to, unlike a button, so the ring would make a click look like
Tab, which most sites don't. The browser's own cursor is the focus indicator: the W3C's guidance
names it a text field's (Understanding 2.4.7, its examples; 1.4.11, its text input figure), so its
colour is never restyled. A dropdown has no cursor, so it keeps the ring, which a click doesn't
show. [High contrast](../../../glossary.md#high-contrast) still draws the outline. A
[quiet](../../../glossary.md#loudness) field's text is at full alpha while it's typed in, contained
or not, as it's what's being written; the rule names quiet, so it's in quiet's layer and wins.

**A contained field shows focus as a field** (`sf-field sf-is-contained sf-on-focus`): while it's
typed in, it takes a tint of its text's colour at the theme's second
[alpha](../../../glossary.md#alpha) step (20%), with no ring, and its text at full alpha as any
[quiet](../../../glossary.md#loudness) field's is. Under the pointer it has the first step (10%), so
both go towards its text's colour and typing is the stronger. A tint of its text's colour shows on
any [surface](../../../glossary.md#surface), the page's own included, so the
[theme](../../../glossary.md#theme) needn't know what the box is and the editor's top bar can be the
page's colour, where the page's colour at half alpha goes the other way from hover and vanishes on
the page. It has no edge, as nothing contained has one. At rest it reads as a title (the editor's
page name). It stays contained while typed in, as it still is, so the look is the theme's rule, not
classes taken off. Its ring's alpha is set to 0, so an error's line stays. The rule is a state rule
(`sf-on-focus`), so the hover tint doesn't take its place while typing.

## Fill parts

A box's [fill](../../../glossary.md#fill) is what it has for its
[loudness](../../../glossary.md#loudness) or kind (a loud button, a tinted danger box) or an
element's own colour (an avatar, a [badge](../../../glossary.md#badge)). Its
[surface](../../../glossary.md#surface) is what it's made of (a
[depth](../../../glossary.md#depth)'s surface, a field, an ordinary button's faint tint). A context
(`sf-is-overlay`, `sf-is-contained`, a [pinned](../../../glossary.md#pinned) cell) changes the
surface, never the fill. A context's rules are in a later
[cascade layer](../../../glossary.md#cascade-layer) than a fill's, so otherwise they would wipe out
a loud label's fill when it floated, and every fill when contained.

The fill is a [part](../../../glossary.md#part), as the line's are. The class that gives a box its
fill sets `--sfx-fill-color` and draws `background: var(--sfx-fill-color)`; a tint also sets
`--sfx-fill-border-color` and draws its border from it. Each surface and context draws
`var(--sfx-fill-color, <its own>)`, so whichever rule wins draws the same fill, and a fill beats a
surface on the same box. Both parts hold a whole colour and are registered as not inherited: a box
inside a loud one doesn't take its fill.

A [theme](../../../glossary.md#theme) changes a fill by setting its part, never `background`:

- On the selector the [root theme](../../../glossary.md#root-theme) draws the fill with, or a
  stronger one: a weaker selector loses to the root's
  ([specificity](../../../glossary.md#specificity) counts before a theme's scope).
- A fill the root theme doesn't have sets the part and draws from it.
- A surface or context background of its own draws `var(--sfx-fill-color, <its own>)`, and a
  context's border `var(--sfx-fill-border-color, <its own>)`, or it paints over a fill.
- Hover and press paint over the fill with the root's colours (`sf-state`, a later layer), so a
  theme restyles them too.
- [Current](../../../glossary.md#current) (`sf-on-current`) draws its tint as
  `var(--sfx-fill-color, <the tint>)`, so a box with a fill keeps it while current, as with a
  context. The tint is its colour's, made as a tinted box's, and its edge is the colour's
  [ink](../../../glossary.md#ink): each colour sets both as parts (`--sfx-tint-color`,
  `--sfx-ink-color`), the brand's when there are none. A box at loudness 2 or 3 that is current
  also shows it by a [glow](../../../glossary.md#glow) round it in its colour's ink, drawn by its
  `::before`, which takes the ink part from the box: one with a fill keeps its fill and its fill's
  edge, and one without (a loudness-2 button with no colour, a loud card) shows the tint as well.
  [Selected](../../../glossary.md#selected) (`sf-on-selected`) looks the same; a swatch, whose
  colour hides a tint, shows it its own way.

## Text parts

A box's text says three things, each a [part](../../../glossary.md#part), as the line's and the
fill's do:

| Part                                                     | Says                                                                                                                     | Set by                                                                            |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Colour (`--sfx-text-color`)                              | the text's colour: a colour's own (an icon's: its [ink](../../../glossary.md#ink)), or a fill's                          | each colour (`sf-variant-*`); each fill                                           |
| [Alpha](../../../glossary.md#alpha) (`--sfx-text-alpha`) | how strongly it shows: [quiet](../../../glossary.md#loudness)'s alpha, or full when hovered or in a quiet field typed in | `sf-loudness-1`, `sf-on-hover`, an `input` or `textarea` with `sf-field` typed in |
| Step (`--sfx-text-step`)                                 | how far a colour's text steps towards the text colour                                                                    | `sf-on-hover`, `sf-on-active`                                                     |

A [fill](../../../glossary.md#fill) is a loud button, chip, tag, status or
[counter](../../../glossary.md#counter), a loud colour, an avatar or the switch's knob; it sets the
text part to its `fg_on_*` (or `fg_inverted`). A fill draws its text at the alpha set; a colour
draws its text, and its icon, at full alpha, so quiet doesn't fade a colour. A field's hint (its
placeholder) isn't its text: the text colour at quiet's alpha (70%), read by neither part, so hover
doesn't brighten it, and italic, so it reads as nothing entered yet beside quiet text at the same
alpha, the editor's "Untitled" too.

Quiet is dimmed, never past what can be read: quiet text reaches 4.5:1 and a quiet icon or the drag
handle 3:1 on the page, a bar, a menu and a modal. [Selected](../../../glossary.md#selected) and
[current](../../../glossary.md#current) read the colour, `var(--sfx-text-color, <the brand's
text>)`: a coloured thing keeps its colour and a loud one its fill's text, one rule each; each says
it again with hover, or the rule for hover on a loud box (below) would win on a loud link that is
current or selected. Under the pointer a loud thing turns dark, so its text is its fill's, or light
where it has no fill of its own (an author's loud link).

Why: hover sets full alpha and a step, and leaves the colour: a warning stays amber under the
pointer, a step towards the text colour, on a tint in its colour. Setting the text back to its
parent's colour (`color: inherit`, to undo quiet) would take every colour's away, so selected,
current and hover would each need a rule per colour to put it back. Selected reads the colour, so
its text doesn't beat a loud fill's (violet on lilac, 2.72:1).

Limits, none in the app: a plain loud button that is current or selected doesn't darken under the
pointer; a quiet coloured avatar's text is at quiet's alpha on its fill.

A [theme](../../../glossary.md#theme) changes text by setting the part, never `color`, as with
fills. The colour and alpha parts are registered as not inherited: a box inside a red or a quiet one
doesn't take its text. The step isn't registered, so it's inherited: a coloured counter inside a
button under the pointer steps with the button's text.
