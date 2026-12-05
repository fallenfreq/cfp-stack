---
kind: spec
for: [content, component, maintainers]
---

# A page's form

A page is written as HTML in one form: the editor writes it in the code view and when a page is
copied, and reads it back; an author writes it in the code view. The editor reads only this form
and converts nothing; HTML in another form isn't read as it.

Why: converting means copying the browser's reading of CSS.

## Classes, not values

A pick is written as classes on the block:

- **A colour** is a class pair, the colour and its see-through step (`sf-bg-primary-5` +
  `sf-bg-alpha-3`; the same for `sf-color-*`, `sf-border-*`, `sf-shadow-color-*`). Text's colour
  is one of its looks, written as the same classes (Text's looks).
- **A shape or scale step** (`sf-shadow-md`, `sf-radius-2`, `sf-text-xl`) is a single class; its
  utility rule composes with any runtime channels on the block.

Classes stay in the cascade layers, so state classes and compound rules still apply. A block's own
style (pasted, or written in the code view) beats every layer, so neither a state class nor a
theme changes it.

**An id is one block's.** A link to an id (`#intro`) goes to the first element that has it.

## Theme values, or a value of its own

A page's colours, corner sizes and text looks are the theme's: a class names one, and a theme
change reaches it. A value of a block's own, in its style or its text's (pasted, or written in the
code view), is kept as the browser reads it and shows over the theme's; the validator points it
out (`prefer-theme-color`, `prefer-theme-radius`, `prefer-theme-text`). `font`, a font, size and
line height in one, is a look of its own too. Text can wear a theme colour and a fixed one
together, the fixed one showing: the warning points that out too, rather than the page dropping
either.

Why: a fixed value is fixed: a theme change doesn't reach it, and as inline style it outranks the
state classes.

## Text's looks

**Text's looks** (a colour and its step, a font, size, line height, letter spacing) are one span:
each look written as its slot's class (`sf-color-danger`, `sf-font-2`) or as a value in its style
(`color: red`). The page writes one span of looks per piece of text: serif text with one red word
is three spans side by side.

Why: one span holds all of a piece of text's looks, so text with a colour and a font keeps both.

Formatting and a span block are both written as `<span>`, so the page tells them apart as it
reads one, by one rule: **everything on the span is a look, with at least one: formatting.
Anything else on it: a span block**, keeping all of it. A look is one of the theme's fixed slots
as a class, not a prefix (`sf-text-block` isn't a size), or a property the looks set in its style
(`color`, `font-family`, `font-size`, `line-height`, `letter-spacing`); a step only beside a
colour class. An id, another class or any other style property makes a span block. Classes and
style are treated alike, and no marker tells them apart. Neither holds other attributes (`title`,
`data-*`). So a span block holding only looks reads back as formatted text, looking the same; to
stay a block it needs a class or id of its own.

Why no marker: it would be on the page only for the editor, and a paste would never carry one.

Limit: text pasted from another page or app always carries more than looks in its style, so each
run is a span block. Enter inside one does nothing, and bold in its style is taken off in the code
view or the Attributes panel.

- **Looks inside looks** aren't read as one: a mark that excludes another (looks inside looks,
  inline code) replaces it for its words, with bold or a link between too. So looks go on one
  span, and inline code takes no looks or other formatting. A span block between keeps both: the
  outer looks go on the block. Why: read as one, they'd need CSS's order copied (an inner class
  beats an outer style).
- **A look on other formatting** (bold, inline code) isn't read: the page keeps one form. Text's
  looks are written outside bold (`<span class="sf-color-danger"><strong>`), the order TipTap
  writes; inline code takes none.

## Blocks

A page renders the same way in the editor and published, so the same rules apply to both. How a
document's blocks sit is fixed CSS served with the theme:

- **Elements** opt into the theme by wearing `sf`, set by the node: `blockquote.sf`, `code.sf`,
  `ul.sf`, `ol.sf`. The theme draws them; the reset leaves the rest bare. A block's own look is
  drawn, as a component's template draws its own, and is never one of its settings: it isn't
  saved, copied or in the code view. Nor is what a block draws from its settings: a to-do item's
  tick box, a table's column list (drawn by their views), so its HTML holds each setting once.
  Inline code is written with its `sf`, as code has no settings for a paste to save it in. A
  heading wears its level's `sf-heading-*` unless it has one of its own.
- **Space between blocks** is in the lowest layer, so a component rule that sets a block's space
  above it wins (themes set looks, not spacing). It belongs to flow containers — the document, a
  node view's content box, a plain div block, a quote, a list item, a task item's content, a table
  cell — where each block after a shown block gets the theme's `md` step above it (`xs` between
  list items); a block hidden at this width, or a placed box (`sl-over`), doesn't count. Space
  under a block merges with the next block's space above, the larger showing, so it can widen a
  gap but not narrow it. Layouts are the author's choice, not the default: an element wearing a
  layout class isn't a flow container, so its gap alone spaces its children.
- **Defaults the author can override** sit in the lowest layer, keyed on markers the node renders
  but never stores: a video fills its width at 16:9, up to 36rem unless it bleeds, until an
  `sl-aspect-*` choice or its own style says otherwise. A video is one box, as an image is: its
  iframe wears its classes, so it bleeds, pins, hides and shows like any block. A video is centred
  by an `sl-center` around it, with `max-width: none` in its own style; `sl-center` on the video
  lays out the same, but isn't the usual way.
