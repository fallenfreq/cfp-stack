---
kind: spec
for: [theme, component, content, maintainers]
---

# sf- classes

The `sf-` classes in four [cascade layers](../glossary.md#cascade-layer):
[bundles](../glossary.md#bundle), [variants](../glossary.md#variant), semantic and utility.
[Element markers](../glossary.md#element-marker), [context classes](../glossary.md#context-class)
and [state classes](../glossary.md#state-class) have pages of their own (element-markers.md,
context-and-states.md), and the layers' order is in cascade-layers.md. Every
[theme](../glossary.md#theme) writes its rules for a class the same way: the
[root theme](../glossary.md#root-theme)'s rules and another theme's own both go inside the
class's `@layer` block:

```css
@layer sf-bundle {
	/* a root theme's rule: its values from tokens */
	.sf-depth-1 {
		background: rgb(var(--sf-surface-0));
		box-shadow: var(--sf-shadow-md);
		border-radius: var(--sf-radius-2);
	}

	/* another theme's own rule: in the same layer; where themes nest, the nearest one wins */
	@scope (.theme-flat) {
		.sf-depth-1 {
			box-shadow: none;
			border: 1px solid rgb(var(--sf-border_color) / var(--sf-border_alpha));
		}
	}
}
```

A theme gives values through [tokens](../glossary.md#token), and chooses which CSS properties a
class sets through its own rules for the class. It uses only the spec's tokens, with no token of
its own in between for one class.

**The vocabulary is the contract; the CSS properties a class sets are the theme's choice.** An
`sf-depth-1` may set `background`, `box-shadow` and `border-radius` in one
[theme](../glossary.md#theme), and `background` and `border` in another. Rules outside the class
don't count on which properties it sets: they wear the class, or read an `--sfx-`
[part](../glossary.md#part) the class's rules set (custom-properties.md).

## Bundles — `sf-bundle`

Classes that each set several CSS properties together, for one meaning.

**Depth**: how far above the page a box seems. It tells the [theme](../glossary.md#theme) where a
box sits among the boxes around it, so that boxes lying on each other look right together: a
drop-down menu at [depth](../glossary.md#depth) 2 over a card at depth 1 must look above it,
however the CSS stacks them.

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

An [element marker](../glossary.md#element-marker) with a colour of its own, worn with a depth
(`sf-drag-handle`), needs a [compound selector](../glossary.md#compound-selector) with that depth
for its colour, as depths are in a later [cascade layer](../glossary.md#cascade-layer) than
markers, so their rules win.

**Headings**: how prominent a heading looks. `<h1>` to `<h6>` say where a heading sits in the
page's outline; these classes say how prominent it looks, and the two don't always match: an
`<h1>` in a deeply nested section may need to look like `sf-heading-2`:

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

A heading wears one at most: it has one prominence.

**Loudness**: how much attention a [block](../glossary.md#block) asks for. A higher number asks
for more:

<!-- begin class list: sf-loudness-1 sf-loudness-2 sf-loudness-3 -->

```text
sf-loudness-1   Asks for the least attention, whatever is around it
                e.g. a footnote, a secondary link
sf-loudness-2   Asks for a moderate amount of attention
sf-loudness-3   Asks for the most attention
                e.g. a screen's main action
```

<!-- end class list -->

[Loudness](../glossary.md#loudness) is the same on every page, not a comparison with the blocks
around it. A block with `sf-loudness-3` asks for the most attention wherever it appears, whether
or not any block near it has `sf-loudness-1` or `sf-loudness-2`. A block with no loudness class
asks for a moderate amount, as `sf-loudness-2` does. The [theme](../glossary.md#theme) draws each
level the same way everywhere: the block says its level, and the theme decides what each level
looks like.

The theme decides which CSS properties show each level: scale, padding, font weight, contrast, or
several together. Loudness is separate from [depth](../glossary.md#depth), which says how boxes
stack: a drop-down menu at depth 2 can have any loudness.

**Size**: how big or compact a [block](../glossary.md#block) is. The
[theme](../glossary.md#theme) picks which properties show each size: padding, border width, gap,
or several together.

Whether size changes padding is the theme's choice; **how** is not: any padding a theme gives
`sf-depth-*` or `sf-size-*` reads the [layout channel](../glossary.md#layout-channel)
`--sf-padding` (`padding: var(--sf-padding)`), never a fixed value. The layout classes read it
too: an [inset](../glossary.md#inset) on a card uses it as its side margins. So a theme that sets
padding directly breaks alignment, with nothing to say so.

Corners stay out of size: a compact breadcrumb and a compact pill want the same size but
different corners, so `border-radius` comes from the element's
[base style](../glossary.md#base-style) (a `<button>`'s, an `<input>`'s) or an `sf-radius-*`
class. So an author picks size and corners separately, and never gets one when they wanted the
other.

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

Size is separate from [depth](../glossary.md#depth) and [loudness](../glossary.md#loudness): a
small pill can be `sf-depth-2 sf-loudness-1 sf-variant-featured sf-size-xs sf-radius-3`, and none
of them limits the others.

No `sf-size-*` class is a valid choice, with a meaning of its own: the theme decides each kind of
element's own size, and an `sf-size-*` class is the author choosing another.

**Boundary**: sets an element apart from what's around it, on its own sides. The
[theme](../glossary.md#theme) decides how: a border, or several properties together (a line's
thickness, style and colour, more space). The part after the hyphen names a side, not a
[scale step](../glossary.md#scale-step).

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

A new family of [bundles](../glossary.md#bundle) joins the
[vocabulary](../glossary.md#vocabulary), in this [cascade layer](../glossary.md#cascade-layer), by
passing the second-level test (vocabulary.md, "Second-level test for bundle families").

## Variants — `sf-variant`

Classes saying what role an element plays. A [variant](../glossary.md#variant) changes only the
[bundle](../glossary.md#bundle) properties it sets itself, and the bundle's other properties
stay. It tells the [theme](../glossary.md#theme) the element's role, so the theme can show it
however fits: a star, a colour, a ribbon.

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
role shown in colour can read louder than plain text), which is the theme's call.
[Loudness](../glossary.md#loudness) is the one way to ask for more or less attention, and it steps
up the same way under every variant. So pick a variant for what it means, never to make something
louder. [Colour roles](../glossary.md#colour-role) (primary, danger, warning, success, info)
combine with any loudness: `sf-loudness-3` alone is a loud button in the theme's neutral look; add
`sf-variant-primary` for the brand colour. Featured is not a colour role: it claims promotion, a
level above a main action. `sf-variant-featured` on a small pill and on a full-width hero section
says the same thing; the theme decides how to show it at each size.

## Semantic — `sf-semantic`

Classes that each set one CSS property from a [semantic token](../glossary.md#semantic-token),
named after it, underscores and all:

```text
sf-fg_primary    color:        rgb(var(--sf-fg_primary))
sf-border_color  border-color: rgb(var(--sf-border_color) / var(--sf-border_alpha))
```

The author says "this property follows the [theme](../glossary.md#theme)'s value", and the theme
sets the value.

## Utility — `sf-utility`

Classes that each set one CSS property from one [scale step](../glossary.md#scale-step) of a
[range token](../glossary.md#range-token), named the same way, with a hyphen before the step:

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

`sf-gap-*` and `sf-padding-*` set [layout channels](../glossary.md#layout-channel) (`--sf-gap`,
`--sf-padding`), which the `sl-` layout classes read: that's how an `sf-` class sets a layout's
spacing, while what the layout does stays [fixed CSS](../glossary.md#fixed-css). They apply only
to the element that wears them (custom-properties.md, "Layout channels").

A shadow class (`sf-shadow-md`) draws in `rgb(var(--sf-shadow) / var(--sf-shadow-opacity))`
unless told otherwise, both [tokens](../glossary.md#token) the [theme](../glossary.md#theme)
sets. Another colour is picked by a class pair, as a background's, text's or border's is:
`sf-shadow-color-*` with `sf-shadow-alpha-*` (in `sf-utility`), through the
[pair property](../glossary.md#pair-property) `--sf-shadow-color`. A page's own
[inline style](../glossary.md#inline-style) (`style="--sf-shadow-color: ..."`) sets the same
[custom property](../glossary.md#custom-property), and beats the classes in every
[cascade layer](../glossary.md#cascade-layer).
