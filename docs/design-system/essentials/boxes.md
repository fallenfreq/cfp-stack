---
kind: spec
for: [theme, component, content, maintainers]
---

# Depth, loudness, size and variants

Four kinds of class set how prominent a box is and the role it plays: its
[depth](../../glossary.md#depth), [loudness](../../glossary.md#loudness) and size, and its
[variant](../../glossary.md#variant). The first three are [bundles](../../glossary.md#bundle):
each class sets several CSS properties together for one meaning, and the
[theme](../../glossary.md#theme) picks the properties.

## Depth

A box's [depth](../../glossary.md#depth) says how far above the page it seems. It tells the
[theme](../../glossary.md#theme) where the box sits among the boxes around it, so that boxes lying
on each other look right together: a drop-down menu at depth 2 over a card at depth 1 must look
above it, however the CSS stacks them.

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

## Loudness

A [block](../../glossary.md#block)'s [loudness](../../glossary.md#loudness) says how much attention
it asks for. A higher number asks for more.

<!-- begin class list: sf-loudness-1 sf-loudness-2 sf-loudness-3 -->

```text
sf-loudness-1   Asks for the least attention, whatever is around it
                e.g. a footnote, a secondary link
sf-loudness-2   Asks for a moderate amount of attention
sf-loudness-3   Asks for the most attention
                e.g. a screen's main action
```

<!-- end class list -->

Loudness is the same on every page, not a comparison with the blocks around it. A block with
`sf-loudness-3` asks for the most attention wherever it appears, whether or not any block near it
has `sf-loudness-1` or `sf-loudness-2`. A block with no loudness class makes no claim on attention:
the [theme](../../glossary.md#theme) draws its plain look, which may match a level or not.

The theme draws each level the same way everywhere, and decides which CSS properties show it:
scale, padding, font weight, contrast, or several together. Loudness is
separate from [depth](../../glossary.md#depth), which says how boxes stack: a drop-down menu at
depth 2 can have any loudness.

## Size

A [block](../../glossary.md#block)'s size says how big or compact it is. The
[theme](../../glossary.md#theme) picks which properties show each size: padding, border width, gap,
or several together. Leaving out `sf-size-*` is a valid choice with a meaning of its own: the size
the theme gives that kind of element. An `sf-size-*` class picks another.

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

Size never sets corners. A compact breadcrumb and a compact pill want the same size but different
corners, so `border-radius` comes from the element's [base style](../../glossary.md#base-style) (a
`<button>`'s, an `<input>`'s) or an `sf-radius-*` class (corners-lines-shadows.md). An author picks
size and corners separately, and never gets one when they wanted the other.

Size is separate from [depth](../../glossary.md#depth) and [loudness](../../glossary.md#loudness)
too: a small pill can be `sf-depth-2 sf-loudness-1 sf-variant-featured sf-size-xs sf-radius-3`, and
none of them limits the others.

Where a box's depth or size gives it padding, an `sf-padding-*` class on the box replaces that
padding (spacing.md).

## Variants

A [variant](../../glossary.md#variant) says what role an element plays. It tells the
[theme](../../glossary.md#theme) the role, so the theme can show it however fits: a star, a colour,
a ribbon. A variant changes only the [bundle](../../glossary.md#bundle) properties it sets itself,
and the bundle's other properties stay.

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
[Loudness](../../glossary.md#loudness) is the one way to ask for more or less attention, and it
steps up the same way under every variant. So pick a variant for what it means, never to make
something louder.

[Colour roles](../../glossary.md#colour-role) (primary, danger, warning, success, info) combine with
any loudness: `sf-loudness-3` alone is a loud button with no colour role; add `sf-variant-primary`
for the brand colour. Featured is not a colour role: it claims promotion, a level above a main
action. `sf-variant-featured` on a small pill and on a full-width hero section says the same thing;
the theme decides how to show it at each size.

Featured and loudness answer different questions, so a box can take both. Featured says the box is
the promoted one, picked out from the rest, such as the week's specials among a menu's boxes;
loudness says how much attention it asks for. A specials box that should also be hard to miss
takes both: `sf-variant-featured sf-loudness-3`.

## For theme and component authors

**Cascade layers.** Depth, [loudness](../../glossary.md#loudness) and size are
[bundles](../../glossary.md#bundle), in the `sf-bundle`
[cascade layer](../../glossary.md#cascade-layer). Variants are in `sf-variant`, the layer above, so
where a variant and a bundle set the same property, the variant wins (cascade-layers.md).

**Padding goes through `--sf-padding`.** Theme authors: whether a size changes padding is your
[theme](../../glossary.md#theme)'s choice; how isn't. Any padding you give `sf-depth-*` or
`sf-size-*` reads the [layout channel](../../glossary.md#layout-channel) `--sf-padding`
(`padding: var(--sf-padding)`), never a fixed value. The layout classes read it too: an
[inset](../../glossary.md#inset) on a card replaces the card's side padding with side margins taken
from `--sf-padding` (side-margins.md). Give a card a fixed padding instead and those margins no
longer match it, with nothing to say so.

**A marker's colour on a depth.** Theme authors: depths are in a later
[cascade layer](../../glossary.md#cascade-layer) than
[element markers](../../glossary.md#element-marker), so where a depth sets a colour, it beats the
colour a marker sets on the same element. A marker with a colour of its own, worn with a depth
(`sf-drag-handle`), keeps it only through a
[compound selector](../../glossary.md#compound-selector) of the marker and that depth. That rule
goes in the depth's layer, as a rule naming several classes goes in the layer of its highest
(cascade-layers.md, "A rule naming several classes"), and wins there by its
[specificity](../../glossary.md#specificity).
