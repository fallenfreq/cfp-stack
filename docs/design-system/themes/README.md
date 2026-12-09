---
kind: spec
for: [theme, component, maintainers]
---

# Themes

This page covers what a [theme](../../glossary.md#theme) is, the CSS it may write and how its
rules reach the page's blocks, the [parts](../../glossary.md#part) the app reads from a
[root theme](../../glossary.md#root-theme), and [high contrast](../../glossary.md#high-contrast).

A [theme](../../glossary.md#theme) is a set of [token](../../glossary.md#token) values, plus its own
rules for classes where it needs them. It's turned on by its
[theme class](../../glossary.md#theme-class), on the element it themes or an ancestor (usually
`<html>`).

```css
/* token values: no cascade layer needed, as each custom property cascades on its own */
.theme-editorial {
	--sf-primary: 30 64 175;
	--sf-primary_ink: var(--sf-primary);
}

/* its own rules for classes: they must go in the class's cascade layer, scoped to the theme */
@layer sf-bundle {
	@scope (.theme-editorial) {
		.sf-depth-1 {
			box-shadow: none;
			border-left: 4px solid rgb(var(--sf-primary));
		}
	}
}
```

A theme sets only what it changes; anything it doesn't set keeps the
[root theme](../../glossary.md#root-theme)'s value, as the root theme is always active.

Where a theme is stored, and how its CSS is made, are up to the app.

**Theme author** decides how the `sf-` classes look. Sets the [tokens](../../glossary.md#token)'
values, such as each [scale step](../../glossary.md#scale-step) of a
[range token](../../glossary.md#range-token) (how much room `--sf-spacing-xl` is), and writes its
own rules for classes where a look needs different CSS properties, not just different values. A
[theme](../../glossary.md#theme)'s rules set looks, never layout: its selectors may name `sl-`
classes, to style a [pinned](../../glossary.md#pinned) element or a
[scroll area](../../glossary.md#scroll-area), and it places its own `::before` and `::after`
decorations, but it never lays out, places or aligns elements. A box's own padding and border are
its looks.

Every [theme](../../glossary.md#theme) writes its rules for a class the same way: the
[root theme](../../glossary.md#root-theme)'s rules and another theme's own both go inside the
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

A theme gives values through [tokens](../../glossary.md#token), and chooses which CSS properties a
class sets through its own rules for the class. It uses only the spec's tokens, with no token of
its own in between for one class.

A theme can style HTML's elements too, and is meant to: where an element already says both what it
is and what to style (`<button>`, `<table>`, `<input>`), the theme's rule names the element
itself, with an [element selector](../../glossary.md#element-selector). An element and classes make
a [compound selector](../../glossary.md#compound-selector) just as classes do together:
`button.sf-variant-danger` is a button whose intent is danger, in the same way as
`.sf-depth-1.sf-variant-featured`. A rule with only an element selector goes in the `sf-element`
[cascade layer](../../glossary.md#cascade-layer), below `sf-bundle`, so any class on the element
wins over it (cascade-layers.md). A rule that names classes too goes in the layer of its highest
class, as any rule does.

**Rules are written for the page's HTML.** [Theme](../../glossary.md#theme) rules and the
[fixed CSS](../../glossary.md#fixed-css) of `sl-` classes are written as if a
[block](../../glossary.md#block)'s child blocks were its
[direct children](../../glossary.md#direct-child), as the page's HTML has them
(`.sf-divide-y > * + *`, `.sl-inset > .sl-bleed`).

- **"After any block" means after a shown block.** A
  [sibling combinator](../../glossary.md#combinator) from any [block](../../glossary.md#block) to a
  later one (`* + X`, `* ~ X`) is also written once for each range of widths that the
  [breakpoints](../../glossary.md#breakpoint) mark out, after a block shown in that range, so a
  block hidden at this width isn't counted (responsive.md). A
  [placed box](../../glossary.md#placed-box) (`sl-over`) isn't counted either, before or after. Only
  a rule from "any block" is written this way: in `h2 + p`, a block hidden between the two still
  counts, as CSS can't say "the nearest shown block before it is a heading".
- A rewritten rule keeps its [specificity](../../glossary.md#specificity).
- **What can't be rewritten:** a `:has()` inside another `:has()` (the browser would drop the
  whole rule), a `:has()` or a child or sibling [combinator](../../glossary.md#combinator) inside
  `:not()`, `:is()` or `:where()`, a sibling combinator at the start of a `:has()`, and a
  selector that already names the two boxes' markers (`data-node-view-wrapper`,
  `data-node-view-content`). A [theme](../../glossary.md#theme) rule like that is written into the
  stylesheet as it is, with a warning, and misses
  [component blocks](../../glossary.md#component-block); [fixed CSS](../../glossary.md#fixed-css)
  like that throws an error as soon as the code loads.

## Parts the app reads

Three `--sfx-` [parts](../../glossary.md#part) are read by the app's own CSS, the same under every
[root theme](../../glossary.md#root-theme), so a root theme that draws what they describe sets them.
Each is registered as not inherited, so a box's part doesn't reach the boxes inside it.

| Part               | Says                                                                                         | Read by                                                                               | Unset           |
| ------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------- |
| `--sfx-line-width` | how wide the line round an element is                                                        | [high contrast](../../glossary.md#high-contrast)'s focus ring, drawn outside the line | `--sf-stroke-2` |
| `--sfx-line-gap`   | the gap between that line and the element                                                    | the same ring; a swatch's focus outline in high contrast                              | no gap          |
| `--sfx-ring-alpha` | the focus ring's [alpha](../../glossary.md#alpha): 0 for a look that shows focus another way | the default focus outline                                                             | full            |

## High contrast

In [high contrast](../../glossary.md#high-contrast) (Windows' forced colours) the browser swaps
every colour for the person's own and keeps only lines and text: [fills](../../glossary.md#fill),
tints and shadows go. The colours are the person's, so a [theme](../../glossary.md#theme) has
nothing to say there: the app's [fixed CSS](../../glossary.md#fixed-css) has rules for it, the same
for every theme, in the last [cascade layer](../../glossary.md#cascade-layer) (`high-contrast`),
based on what the classes mean:

- `sf-on-current` and `sf-on-selected` take the person's selection colours, as the system's own
  lists and tabs show them: the fill in `Highlight`, and everything the browser would draw in the
  text colour (text, icons, borders, lines), on the element and everything inside it, in
  `HighlightText`. Shadows and tints go; the border goes transparent, so the fill reaches the
  edge. The browser leaves these elements alone (`forced-color-adjust: none`), as it would draw a
  [backplate](../../glossary.md#backplate) in the background colour behind the text, hiding it on
  the fill, so these rules do its job instead. Focus shows as the outline in the text colour,
  outside the fill; on an element with a line round it (`sf-is-error`, `sf-is-warning`,
  `sf-on-targeted`), which lies over the fill, focus is a ring outside the line.
- `sf-thumb` is drawn in the text colour (`CanvasText`). When it's
  [current](../../glossary.md#current) (a switch that is on), it sits on the selection fill, so it
  takes the selection colours the other way round, its icon in `Highlight`: a switch that is on
  looks different from one that is off, and its icon shows.
- `sf-swatch` keeps its colour, as the colour is its content. Its border and focus outline take
  the text colour; its focus outline keeps its [outline offset](../../glossary.md#outline-offset)
  (`--sfx-line-gap`) and has no ring, and the hover outline isn't drawn. What a theme draws on a
  swatch (`::before`, `::after`, its children) takes the person's colours, so anything meant to
  show there is drawn with a border or outline, not a shadow.

Elsewhere keyboard focus needs no rule: outlines are kept, and Chrome draws a focused element's
outline in the person's highlight colour, so focus still shows on an element whose outline is its
line. Nothing else gets a rule there, as on most sites: hover, pressing, dragging, tints,
`sf-on-ancestor`.
