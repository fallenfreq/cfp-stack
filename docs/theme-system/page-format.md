---
kind: spec
for: [content, component, maintainers]
---

# A page's form

Picker choices land in storage by a uniform pattern:

- **Palette pick** → class pair on `node.attrs.class` (`sf-bg-primary-5` + `sf-bg-alpha-3`,
  same shape for `sf-color-*`, `sf-border-*`, `sf-shadow-color-*`); text's colour is one of its
  looks, written as the same classes (Text's looks). Stays in the cascade layer system; state
  classes and compound rules can still intercept. Kept as the colour's names (below).
- **Shape/scale token pick** (`sf-shadow-md`, `sf-radius-2`, `sf-text-xl`) → single class
  on `node.attrs.class`; the utility rule composes with any accompanying runtime state
  vars.

No tool writes a value of its own into a block's style (`node.attrs.style`): one comes from a
paste or the code view, and is kept. It beats every layer, so state classes can't change it, nor
a theme. A tool's pick replaces the value it would override (the colour tools and Corners, below).

**An id is one block's.** A link to an id (`#intro`) goes to the first element that has it.

**The colour tools offer the theme's colours only** (owner, 2026-11-14). A free colour is
fixed: a theme change doesn't reach it, and as inline style it outranks the state classes. A
colour not from the theme that a page already has (pasted, or written in the code view) is kept,
as the browser reads it, and `prefer-theme-color` points it out; picking a theme colour replaces
it. Text can wear a theme colour and a fixed one together, the fixed one showing: the warning
points that out too, rather than the page dropping either. If free colours are ever wanted,
they're a tool of their own, not part of the theme's colour tools.

The tools keep a theme colour as its names, the colour's and its see-through step's (`primary-5`,
`3`), from the class they read to the class they write, so nothing is turned into a colour value
and read back: a class the theme makes no colour for (`sf-color-brand`) is written back as it
came, and a see-through step needs no theme tokens to be kept.

**Text's looks** (a colour and its step, a font, size, line height, letter spacing) are one mark,
TipTap's text style (`textStyleMark.ts`): a setting for each look, holding its slot's name
(`danger`, `2`), written as its class, and `style`, a look written as a value (`color: red`). With
a mark per look, the first to read a span kept only its own looks: a colour and a font lost the
font. The page writes one span of looks per piece of text: serif text with one red word is three
spans side by side.

Formatting and a span block are both written as `<span>`, so the page tells them apart as it
reads one, by one rule (`isTextLooks`, `shared/textLooks.ts`; owner, 2026-11-15): **everything on
the span is a look, with at least one: formatting. Anything else on it: a span block**, keeping
all of it. A look is one of the theme's fixed slots as a class, not a prefix (`sf-text-block` isn't
a size), or a property the looks set in its style (`color`, `font-family`, `font-size`,
`line-height`, `letter-spacing`); a step only beside a colour class. An id, another class or any
other style property makes a span block. Classes and style are treated alike, and no marker tells
them apart: the page would carry it only for the editor, and a paste never would. Neither keeps
other attributes (`title`, `data-*`); the code view refuses them. So a span block holding only
looks reads back as formatted text, looking the same; to stay a block it needs a class or id of
its own. Text pasted from another page or app always carries more than looks in its style, so
each run is a span block (owner, 2026-11-19: accepted; Enter inside one does nothing, and bold in
its style is taken off in the code view or the Attributes panel).

The editor reads only the page's own form and converts nothing, as converting means copying the
browser's reading of CSS (owner, 2026-11-15). Other sources' forms are for a converter at the
paste (`todo.md`, "A converter for pasted HTML").

- **Looks inside looks** aren't read as one. ProseMirror's reading stands: a mark that excludes
  another (looks inside looks, inline code) replaces it for its words, with bold or a link between
  too. The code view's check doesn't predict this: it asks whether a mark's words all came out
  inside what was written for it, and refuses one whose didn't, saying what to write: "… Put the
  looks on one span.", "…: inline code takes no looks." or "…: inline code takes no other
  formatting." A span block between keeps both: ProseMirror puts the outer looks on the block.
  Read as one, they'd need CSS's order copied (an inner class beats an outer style).
- **A look on other formatting** (bold, inline code) isn't read: the page keeps one form, and the
  code view says where it goes: on a span around bold, and none on inline code (owner,
  2026-11-15). Text's looks are written
  outside bold (`<span class="sf-color-danger"><strong>`), TipTap's order.
- **A pick** sets only its own looks and keeps the others, taking the property each sets out of
  the style (`setTextLooks`): a theme colour picked over a pasted red shows, and a size picked
  keeps a pasted font.
- **A look of its own** (in a style, pasted or written in the code view) is kept and shows over
  the theme's, though it isn't one of them. `prefer-theme-text` points it out, as
  `prefer-theme-color` does a colour; a pick replaces it. `font` (a font, size and line height in
  one) isn't a property the looks set, so no pick takes it out: it's taken off in the code view
  (owner, 2026-11-20).

Content renders through TipTap both in the editor and on published pages (a read-only
editor), so the same rules apply to both. The editor, the home page and the preview show it
in the page shell (`SfPageShell`), so a page is edited as it sits there. A collection's sheet
(`StackableSheet`) is an inset whose margin is its padding, so a page there sits on the
sheet's line and bleeds to its edges. How a document's blocks sit is fixed CSS served
with the theme (`api/src/domain/css/`), so it can read the one list of layouts that space
their items with a gap (`GAP_LAYOUTS` in `shared/layouts.ts`, which the validator reads too):

- **Elements** opt into the theme by wearing `sf`, set by the node: `blockquote.sf`,
  `code.sf`, `ul.sf`, `ol.sf`. The theme draws them; the reset leaves the rest bare. A block's
  own look is drawn, as a component's template draws its own, and is never one of its settings
  (`ownLook`): it isn't saved, copied or in the code view. Nor is what a block draws from its
  settings: a to-do item's tick box, a table's column list (drawn by their views), so its HTML
  holds each setting once. Inline code is written with its `sf`, as code has no settings for a
  paste to save it in. A heading wears its level's `sf-heading-*` unless it has one of its own.
- **Space between blocks** is `blockSpacing.ts`, in the lowest layer so a component rule that
  sets a block's space above it wins (themes set looks, not spacing). It belongs to flow
  containers — the document, a node view's content box, a plain div block, a quote, a list
  item, a task item's content, a table cell — where each block after a shown block gets the
  theme's `md` step above it (`xs` between list items); a block hidden at this width, or a
  placed box (`sl-over`), doesn't count. Space under a block merges with the next block's space above, the larger showing, so
  it can widen a gap but not narrow it. Layouts are the author's
  choice, not the default: an element wearing a layout class isn't a flow container, so
  its gap alone spaces its children.
- **Defaults the author can override** sit in the lowest layer, keyed on markers the node
  renders but never stores: a video fills its width at 16:9, up to 36rem unless it bleeds
  (`embeds.ts`), until an `sl-aspect-*` choice or its own style says otherwise. A video is one box, as an image is: its
  iframe wears its classes, so it bleeds, pins, hides and shows like any block
  (`youtubeExtension.ts`). A video is centred by an `sl-center` around it, with `max-width: none`
  in its own style; `sl-center` on the video lays out the same, but isn't the usual way.

## Corners

**The Corners tool offers the theme's sizes only** (owner, 2026-11-14), as the colour tools offer
its colours: a size in pixels doesn't change with the theme. Its row is "none", then the theme's
sizes (`sf-radius-0` … `sf-radius-full`):

- **none** takes the setting off, so the block's corners are the theme's for it: a Card's are
  rounded (8px in the default theme), a paragraph's square. A theme change reaches them.
- **0** is square whatever the theme does for the block: a Card set to 0 stays square.

A block's own corner size (in its style, from a paste or the code view) shows over its class.
It's kept, as written, and the tool says "Not a theme size", as it does for a size class the theme
doesn't have; picking a size or none replaces it. `prefer-theme-radius` points it out. The tool
doesn't read the size's value, so any way of writing one (a single corner, logical corners, oval
corners) is kept whole, and `0` or a theme size written in the style says "Not a theme size" too
(owner, 2026-11-14), as the colour tools say of a colour in a block's style. Which properties set a corner is one list, `shared/corners.ts`, read by the
tool and the rule.
