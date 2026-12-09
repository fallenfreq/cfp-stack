---
kind: spec
for: [theme, component, content, maintainers]
---

# sf- classes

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

## Bundles — `sf-bundle`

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
