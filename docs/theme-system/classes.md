---
kind: spec
for: [theme, component, content, maintainers]
---

# sf- classes

Six layers in cascade order. The same authoring pattern applies everywhere — defaults
and theme overrides both live inside the matching `@layer` block:

```css
@layer sf-bundle {
	/* default — uses tokens for values */
	.sf-depth-1 {
		background: rgb(var(--sf-surface-2));
		box-shadow: var(--sf-shadow-md);
		border-radius: var(--sf-radius-2);
	}

	/* theme override — same layer; the nearest theme wins */
	@scope (.theme-flat) {
		.sf-depth-1 {
			box-shadow: none;
			border: 1px solid rgb(var(--sf-border_color) / var(--sf-border_alpha));
		}
	}
}
```

Tokens for values. Class overrides for which properties to use. Theme authors work
entirely within the shared token vocabulary — no class-specific intermediate tokens.

**The vocabulary is the contract; the CSS properties a class expresses are the theme's
choice.** A `sf-depth-1` may set `background + shadow + radius` in one theme and
`background + border` in another. Consumers outside the class don't reach for specific
properties — they either wear the class or read a bridge variable (`--sfx-*`) the class
sets by contract.

## Bundles — `sf-bundle`

Multi-property classes that establish a coherent set of CSS properties as a unit.

**Depth** — visual layer position. Tells the theme where an element sits in the perceived
UI hierarchy so adjacent layers look correct together. A depth-2 dropdown sitting on a
depth-1 card needs to read as above it — depth coordinates that relationship regardless
of how CSS implements the actual stacking.

<!-- begin class list: sf-depth-0 sf-depth-1 sf-depth-2 sf-depth-3 -->

```text
sf-depth-0   Level with the page: the page itself, or a box lying flat on it
sf-depth-1   One level above the page
             e.g. a card, a panel, a bar
sf-depth-2   Above what's at level 1
             e.g. a drop-down menu, a popover
sf-depth-3   Above everything else
             e.g. a modal
```

<!-- end class list -->

**Headings** — typographic prominence. h1–h6 encode document outline position; these
classes carry visual prominence, which does not always align — a deeply nested section's
h1 may need heading-2 treatment:

<!-- begin class list: sf-heading-1 sf-heading-2 sf-heading-3 -->

```text
sf-heading-1   The most prominent heading, whatever its place in the outline (h1–h6)
               e.g. a page's title
sf-heading-2   A heading one step less prominent
               e.g. a section's title
sf-heading-3   A heading two steps less prominent
               e.g. a title within a section
```

<!-- end class list -->

A heading wears one: it has one prominence.

**Loudness** — attention hierarchy among sibling content blocks. Higher number = more
attention, consistent with the rest of the numbered scales in the system:

<!-- begin class list: sf-loudness-1 sf-loudness-2 sf-loudness-3 -->

```text
sf-loudness-1   Asks for the least attention, whatever is around it
                e.g. a footnote, a secondary link
sf-loudness-2   Asks for a moderate amount of attention
sf-loudness-3   Asks for the most attention
                e.g. a screen's main action
```

<!-- end class list -->

Loudness is an absolute scale of attention, not a claim about neighbours. A block set to
`sf-loudness-3` asks for the most attention on every page it appears, whether or not any
`sf-loudness-1` or `sf-loudness-2` blocks are present. A block with no loudness class asks for
moderate attention, as `sf-loudness-2` does. The theme applies the same
treatment consistently — the block declares its level and the theme decides what each level
looks like.

The theme decides which CSS properties express each level — scale, padding, type weight,
contrast, or a combination. Depth coordinates layering relationships; loudness is
independent of that — a depth-2 dropdown can be any loudness.

**Size** — form-factor scale. Declares how large or tight the block reads. The theme
picks which properties express each step — padding, border weight, gap, or a
combination. Whether size changes padding is the theme's choice; **how** is not: any
padding a theme gives `sf-depth-*` / `sf-size-*` goes through `--sf-padding`
(read from it), never a hard-coded `padding`. Layout reads it — an inset
card uses it as its margins — so a theme that pads directly breaks alignment silently.
Shape stays _out_ of size: a compact breadcrumb and a compact pill both want the same
scale but different radii, so `border-radius` comes from the element's own rule (bare
`<button>`, `<input>`) or an explicit `sf-radius-*` utility. Decoupling lets an author
pick scale and shape independently rather than getting one when they wanted the other.

<!-- begin class list: sf-size-2xs sf-size-xs sf-size-sm sf-size-md sf-size-lg sf-size-xl -->

```text
sf-size-2xs   The tightest size
              e.g. a breadcrumb, a dense chip
sf-size-xs    Compact
              e.g. an icon button, a small tag
sf-size-sm    Small
              e.g. a small button
sf-size-md    Standard
sf-size-lg    Large
              e.g. a featured tile
sf-size-xl    The largest
              e.g. a hero section
```

<!-- end class list -->

Size is independent of depth and loudness. A small pill can be `sf-depth-2 sf-loudness-1
sf-variant-featured sf-size-xs sf-radius-3`; the axes do not constrain each other.

Absence of `sf-size-*` is a valid, meaningful state. The theme decides what the default
scale is for any given element type; `sf-size-*` is the author's explicit override.

**Boundary** — visual separation on the element's own sides. The theme decides the full
treatment; the default is a themed border, but themes may compose multi-property (line
weight, style, colour, spacing increase). No scale step is involved; the hyphen is a
positional qualifier, not a scale selector.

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

**Divide** — visual separation between an element's children (applied to the parent).
Targets `> * + *`. `sf-divide-y` pairs naturally with `sl-stack`; `sf-divide-x` with
`sl-cluster` or `sl-columns`. A child hidden at this width (`sl-hide-below-*`,
`sl-show-below-*`) doesn't count, so lines go only between shown children: hiding the first
leaves no line at the top (collapse.md).

<!-- begin class list: sf-divide-x sf-divide-y -->

```text
sf-divide-x   Its children are set apart from each other, side by side
sf-divide-y   Its children are set apart from each other, one above another
```

<!-- end class list -->

New bundle families join this layer through the second-level admission test (vocabulary.md, "Second-level test for bundle families").

## Variants — `sf-variant`

Semantic intent modifiers. The variant overrides only the bundle properties it touches;
every other bundle property survives. The variant tells the theme what role this element
plays so it can be expressed appropriately — a star, a colour, a badge, whatever fits.

<!-- begin class list: sf-variant-featured sf-variant-primary sf-variant-danger sf-variant-warning sf-variant-success sf-variant-info sf-variant-alt-1 -->

```text
sf-variant-featured   Picked out and promoted above the rest
                      e.g. a featured product, a recommended plan
sf-variant-primary    The brand's role: it stands for the brand or the main thing to do; it doesn't
                      claim promotion (that's featured)
                      e.g. a main action, a sign-up link
sf-variant-danger     Destroys something, or reports a failure
                      e.g. delete, an error message
sf-variant-warning    Needs care, but nothing is destroyed or has failed
                      e.g. a message about unsaved changes
sf-variant-success    A good outcome
                      e.g. a confirmation, a finished task
sf-variant-info       Something to know that is neither good nor bad news
                      e.g. a hint, a tip
sf-variant-alt-1      Told apart from a sibling, without ranking above it or carrying a role
                      e.g. alternate rows, alternating cards
```

<!-- end class list -->

A variant names a role, not an amount of attention. Its look may add some emphasis of its own (a
role shown in colour can read louder than plain text), which is the theme's call. Loudness is the
one way to ask for more or less attention, and it steps up the same way under every variant. So
pick a variant for what it means, never to make something louder. Colour roles (primary,
danger, warning, success) combine with any loudness: `sf-loudness-3` alone is a loud button
in the theme's neutral form; add `sf-variant-primary` for the brand colour. Featured is not
a colour role — it claims promotion, a level above a main action. `sf-variant-featured` on a
small pill and on a full-width hero section both signal the same intent; the theme decides
how to express it at each size.

On a box, loudness steps the same box up: a variant alone colours the text,
`sf-loudness-2` gives it a tint and a border in that colour with the text around it, `sf-loudness-3` fills it solid
with the matching `fg_on_*` text. The loudness-2 shades are solid: the colour mixed
into a base each theme picks, so they look the same on any surface. Coloured text is the colour moved halfway to the normal text's brightness with
its colourfulness kept, so it reads on light and dark alike. One colour value per role
serves both modes. Hover and press step each fill a little further without losing it.
A floating or contained box keeps its fill (root-theme/parts.md, "Fill parts"): the tint is solid, so the page
doesn't show through, and a floating tint keeps its depth's shadow (read through
`--sfx-depth-shadow`).

**Quiet is a shade of the text around it.** Quiet text, quiet icons and hover and press
tints (except on a tinted box or one that is on, which step up their colour's tint) are made
from the text colour where they sit (`currentColor`), not from the theme's
`fg_primary`. So a quiet close button on a solid red box is a faded version of that box's
white text, and on a card a faded version of the card's text. Each box sets only its own
text colour: a solid fill its `fg_on_*`, a `sf-depth-*` surface the theme's `fg_primary`, so
a card inside a coloured box has normal text again. No rule redefines a theme token.
Quiet passes its strength rather than a colour (root-theme/parts.md, "Text parts"), which a
colour's words don't read, and hover passes full strength.
A marker with its own colour that is worn with a depth (`sf-drag-handle`) needs a compound
with that depth, since depth sits in the higher layer.

## Semantic — `sf-semantic`

Single-property classes that bind one CSS property to a shared semantic token (underscore
naming, mirroring the token name).

```text
sf-fg_primary    color:        rgb(var(--sf-fg_primary))
sf-border_color  border-color: rgb(var(--sf-border_color) / var(--sf-border_alpha))
```

The author signals "this property should track a theme value"; the theme controls the
value.

## Utility — `sf-utility`

Single-property classes that bind one CSS property to a specific scale step (hyphen
naming, mirroring the token name).

```text
sf-radius-3        border-radius:   var(--sf-radius-3)
sf-shadow-md       box-shadow:      var(--sf-shadow-md)
sf-text-xl         font-size:       var(--sf-text-xl)
sf-leading-snug    line-height:     var(--sf-leading-snug)
sf-tracking-wide   letter-spacing:  var(--sf-tracking-wide)
sf-font-1          font-family:     var(--sf-font-1)
sf-weight-3        font-weight:     var(--sf-weight-3)
sf-gap-md          --sf-gap:        var(--sf-spacing-md)
sf-padding-lg      --sf-padding:    var(--sf-spacing-lg)
```

`sf-gap-*` and `sf-padding-*` set runtime-state custom properties (`--sf-gap`,
`--sf-padding`) that layout primitives read — this is how the styling system feeds
spacing into the layout system without compromising layout's structural fixity. They
apply to the element that wears them only (custom-properties.md, "Layout channels").

`sf-shadow-*` uses `rgb(var(--sf-shadow) / var(--sf-shadow-opacity))` as its default
colour composition, both theme-controlled. Colour picks follow the same class-pair pattern as
bg/text/border: `sf-shadow-color-*` + `sf-shadow-alpha-*` (in `sf-utility`). A page's own
`style="--sf-shadow-color: ..."` sets the same var and beats the layered classes.
