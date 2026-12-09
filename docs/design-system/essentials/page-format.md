---
kind: spec
for: [content, component, maintainers]
---

# A page's HTML

A page is written as HTML in one form: the editor writes it in the
[code view](../../glossary.md#code-view) and when a page is copied, and reads it back; an author
writes it in the code view. The editor reads only this form and converts nothing; HTML in another
form isn't read as it.

Why: converting means copying the browser's reading of CSS.

## Classes, not values

A value from the [theme](../../glossary.md#theme) is written as classes on the
[block](../../glossary.md#block):

- **A colour** is a class pair, the colour and its [alpha](../../glossary.md#alpha) step
  (`sf-bg-primary-5` + `sf-bg-alpha-3`; the same for `sf-color-*`, `sf-border-*`,
  `sf-shadow-color-*`). Text's colour is one of its [text styles](../../glossary.md#text-style),
  written as the same classes (Text styles, below).
- **A scale step** (`sf-shadow-md`, `sf-radius-2`, `sf-text-xl`) is a single class; its rule
  works with any [pair properties](../../glossary.md#pair-property) on the
  [block](../../glossary.md#block).

Class rules stay in the [cascade layers](../../glossary.md#cascade-layer), so
[state classes](../../glossary.md#state-class) and
[compound selectors](../../glossary.md#compound-selector) still apply. A block's own
[inline style](../../glossary.md#inline-style) (pasted, or written in the
[code view](../../glossary.md#code-view)) beats every layer, so neither a state class nor a
[theme](../../glossary.md#theme) changes it.

**An id is one block's.** A link to an id (`#intro`) goes to the first element that has it.

## Theme values, or a value of its own

A page's colours, corner sizes and [text styles](../../glossary.md#text-style) are the
[theme](../../glossary.md#theme)'s: a class names one, and a theme change reaches it. A value of a
[block](../../glossary.md#block)'s own, in its [inline style](../../glossary.md#inline-style) or its
text's (pasted, or written in the [code view](../../glossary.md#code-view)), is kept as the browser
reads it and shows over the theme's; the validator points it out (`prefer-theme-color`,
`prefer-theme-radius`, `prefer-theme-text`). The `font` shorthand, a font, size and line height in
one, is a value of its own too. Text can wear a theme colour and a fixed one together, the fixed
one showing: the validator's [suggestion](../../glossary.md#suggestion) points that out too, rather
than the page dropping either.

Why: a fixed value is fixed: a theme change doesn't reach it, and as an inline style it outranks
the [state classes](../../glossary.md#state-class).

## Text styles

**Text styles** (a colour and its [alpha](../../glossary.md#alpha) step, a font, size, line height,
letter spacing) are one span: each written as its class (`sf-color-danger`, `sf-font-2`) or as a
value in its [inline style](../../glossary.md#inline-style) (`color: red`). The page writes one span
of [text styles](../../glossary.md#text-style) per piece of text: serif text with one red word is
three spans side by side.

Why: one span holds all of a piece of text's styles, so text with a colour and a font keeps both.

Formatting and an [inline node](../../glossary.md#inline-node) are both written as `<span>`, so the
page tells them apart as it reads one, by one rule: **everything on the span is a text style, with
at least one: formatting. Anything else on it: an inline node**, keeping all of it. A text style
is a class naming one of the [theme](../../glossary.md#theme)'s values, read by its whole name, not
its prefix (`sf-text-block` isn't a size), or a property text styles set in the inline style
(`color`, `font-family`, `font-size`, `line-height`, `letter-spacing`); an alpha step only beside
a colour class. An id, another class or any other property in the inline style makes an inline
node. Classes and inline style are treated alike, and no marker tells formatting from an inline
node. Neither holds other attributes (`title`, `data-*`). So an inline node holding only text
styles reads back as formatted text, looking the same; to stay an inline node it needs a class or
id of its own.

Why no marker: it would be on the page only for the editor, and a paste would never carry one.

Limit: text pasted from another page or app always carries more than text styles in its inline
style, so each run is an inline node. Enter inside one does nothing, and bold in its inline style
is taken off in the [code view](../../glossary.md#code-view) or the
[Attributes panel](../../glossary.md#attributes-panel).

- **Nested text styles** aren't read as one: the inner span's
  [text styles](../../glossary.md#text-style) replace the outer's for its words, with bold or a link
  between too, as inline code replaces the formatting round it. So text styles go on one span, and
  inline code takes no text styles or other formatting. An
  [inline node](../../glossary.md#inline-node) between keeps both: the outer text styles go on the
  inline node. Why: read as one, they'd need CSS's order copied (an inner class beats an outer
  [inline style](../../glossary.md#inline-style)).
- **A text style on other formatting** (bold, inline code) isn't read: the page keeps one form.
  [Text styles](../../glossary.md#text-style) are written outside bold
  (`<span class="sf-color-danger"><strong>`), the order TipTap writes; inline code takes none.

## Blocks

A page renders the same way in the editor and published, so the same rules apply to both. How a
document's [blocks](../../glossary.md#block) sit is [fixed CSS](../../glossary.md#fixed-css) served
with the [theme](../../glossary.md#theme):

- **Elements** opt into the [theme](../../glossary.md#theme) by wearing `sf`, which the editor writes
  on them: `blockquote.sf`, `code.sf`, `ul.sf`, `ol.sf`. The theme draws them; the reset leaves
  the rest bare. A [block](../../glossary.md#block)'s own look is drawn, as a component's template
  draws its own, and is never one of its settings: it isn't saved, copied or in the
  [code view](../../glossary.md#code-view). Nor is what a block draws from its settings: a to-do
  item's tick box, a table's column list (drawn by their [node views](../../glossary.md#node-view)),
  so its HTML holds each setting once. Inline code is written with its `sf`, as code has no
  settings for a paste to save it in. A heading wears its level's `sf-heading-*` unless it has one
  of its own.
- **Space between blocks** is in the lowest [cascade layer](../../glossary.md#cascade-layer), so a
  component rule that sets a [block](../../glossary.md#block)'s space above it wins (themes set
  looks, not spacing). It belongs to [flow containers](../../glossary.md#flow-container) — the
  document, a [node view](../../glossary.md#node-view)'s content box, a plain div block, a quote, a
  list item, a task item's content, a table cell — where each block after a shown block gets the
  [theme](../../glossary.md#theme)'s spacing at the `md` [scale step](../../glossary.md#scale-step)
  above it (`xs` between list items); a block hidden at this width, or a
  [placed box](../../glossary.md#placed-box) (`sl-over`), doesn't count. Space under a block merges
  with the next block's space above, the larger showing, so it can widen a gap but not narrow it.
  Layouts are the author's choice, not the default: an element wearing a layout class isn't a
  flow container, so its gap alone spaces its children.
- **Defaults the author can override** sit in the lowest
  [cascade layer](../../glossary.md#cascade-layer), keyed on attributes the editor writes on a block
  but never keeps as one of its settings: a video fills its width at 16:9, up to 36rem unless it
  [bleeds](../../glossary.md#bleed), until an [aspect ratio](../../glossary.md#aspect-ratio) class
  (`sl-aspect-*`) or its own [inline style](../../glossary.md#inline-style) says otherwise. A video
  is one box, as an image is: its iframe wears its classes, so it bleeds, pins, hides and shows
  like any [block](../../glossary.md#block). A video is centred by an `sl-center` around it, with
  `max-width: none` in its own inline style; `sl-center` on the video lays out the same, but isn't
  the usual way.
