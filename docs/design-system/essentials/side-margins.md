---
kind: spec
for: [theme, component, content, maintainers]
---

# Side margins and full-width boxes

This page covers an [inset](../../glossary.md#inset)'s side margins: how wide they are, how a box
[bleeds](../../glossary.md#bleed) (reaches past them to the edges), and how a box lines its content up
with them. The margins are room an inset keeps at its sides, not CSS `margin`.

`sl-inset` is a stack whose children sit inside side margins. The inner edge of those margins is
the [inset line](../../glossary.md#inset-line): where content starts. `sl-bleed` on a
[direct child](../../glossary.md#direct-child) lets it span the margins and reach the inset's edges;
`sl-inset-line` on any element puts its content back on the inset line.

<!-- begin class list: sl-bleed sl-inset-line -->

```text
sl-bleed        Reaches across its inset's side margins to its edges
                e.g. a full-width picture, a full-bleed box
sl-inset-line   Puts its content back on the inset line while its box spans the margins
                e.g. a full-bleed box's text lined up with the page's text
```

<!-- end class list -->

```html
<div class="sl-inset">
	<h1>Title</h1>
	<!-- on the inset line -->
	<img class="sl-bleed" src="hills.jpg" alt="Hills at dawn" width="1600" height="900" />
	<!-- edge to edge -->
	<div class="sl-bleed sf-depth-1 sl-inset-line">
		<!-- background edge to edge, -->
		…
		<!-- content on the inset line -->
	</div>
</div>
```

**How wide the margins are**

<!-- begin token list: --sf-spacing_page --sf-width_page -->

```text
--sf-spacing_page   The room between the screen's edges and the page's content
--sf-width_page     The widest the page's content gets
```

<!-- end token list -->

- The outermost [inset](../../glossary.md#inset) uses the page margin, `--sf-spacing_page`: a
  [theme](../../glossary.md#theme) value for the room between the screen's side edges and content.
- The page's content column stops growing at the page width, `--sf-width_page`, a theme value.
  Past it the column centres and the margins grow to fill the rest;
  [bleeding](../../glossary.md#bleed) children still reach the screen edges, and the
  [inset line](../../glossary.md#inset-line) moves with the column. A very large length turns the
  limit off. Every page gets it; there is no per-page opt-out.
- Every plain inset applies the page width again: inside a box wider than the page width (a
  screen-wide card that isn't itself an inset), its content centres at the page width.
- An inset that bleeds inside another carries the same margin, so they share one inset line. One
  that doesn't bleed sits inside the inset line, so its content moves in by another margin.
- A raised box that is an inset (`sf-depth-1 sl-inset`, to [depth](../../glossary.md#depth) 3) uses
  its own padding as the margin, whatever the theme gives it. The card looks unchanged, its
  children can bleed to its edges, and everything inside lines up with the card instead of the
  page. The page width doesn't apply inside it: the card's column is its full width. An inset on
  depth 0, the page's [surface](../../glossary.md#surface), is a plain inset.
- Unless the raised box itself bleeds (a [direct child](../../glossary.md#direct-child) of an
  inset): its edges are then the parent inset's edges, so the parent's inset line carries on
  through it. A coloured [full-bleed box](../../glossary.md#full-bleed-box)
  (`sl-bleed sl-inset sf-depth-1`) keeps the page's inset line. Where `sl-bleed` does nothing (no
  inset around it), the card keeps its own padding.

**Putting content on the inset line**: `sl-inset-line` sets the element's side padding so its
content starts on the [inset line](../../glossary.md#inset-line) of the [inset](../../glossary.md#inset)
it sits in. The padding is worked out from the full width, so use it on something that spans the
full width: a [bleeding](../../glossary.md#bleed) child, or something that spans the screen outside
any inset (a toolbar). Outside any inset there is no page column, so its content sits one page margin from the
screen edge at any width. Common cases:

| Want                                                                 | Classes                                                                                                  |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Image or [block](../../glossary.md#block) edge to edge               | `sl-bleed`                                                                                               |
| [Full-bleed box](../../glossary.md#full-bleed-box), stack of content | `sl-bleed sl-inset` (children can bleed again)                                                           |
| Full-bleed box or bar, row of controls                               | `sl-bleed sl-inset-line`                                                                                 |
| Scrolling table: starts on the inset line, scrolls to the edge       | box with no padding `sl-bleed`, [scroll area](../../glossary.md#scroll-area) `sl-scroll-x sl-inset-line` |
| Screen-wide bar, content full width (a toolbar)                      | `sl-inset-line`, outside any inset                                                                       |
| Screen-wide bar, content lines up with the page (a nav)              | wrapper `sl-inset`, bar `sl-bleed sl-inset-line`                                                         |

A padded box around an `sl-inset-line` element adds its padding: the content ends up one padding
further in. In a scroll area that is also `sl-inset-line`, a [pinned](../../glossary.md#pinned) item
(`sl-pin-*`) sits at the scroll area's edge, not on the inset line: the scroll area drops its
`sl-inset-line` padding on that side.

**A document in an inset.** Whatever shows a document decides whether it sits in an
[inset](../../glossary.md#inset) (where the app shows one: docs/editor.md, "Where a page is shown").
In one, the document's own [blocks](../../glossary.md#block) count as the inset's children:

- They sit on its [inset line](../../glossary.md#inset-line), and one set to
  [bleed](../../glossary.md#bleed) reaches its edges.
- A [full-bleed box](../../glossary.md#full-bleed-box) or bar keeps its content on the inset line, as
  in the table above.
- Outside an inset, a document has no margins of its own, so it can be shown anywhere.

**Rules**

- **Margins come only from an inset.** A plain [inset](../../glossary.md#inset) reads the page
  margin; a raised box that is an inset sets its own padding as the margin, for itself and what's
  inside it. Outside an `sl-inset`, `sl-bleed` does nothing.
- `sl-inset` arranges its children, so it takes no other arrangement (layout.md, "Layout
  primitives", "One arrangement per box").
- **Direct children only.** [Bleed](../../glossary.md#bleed) reaches the nearest
  [inset](../../glossary.md#inset). A document's own [blocks](../../glossary.md#block) count as its
  children.
- **A centred column doesn't bleed.** A reading column that spans edge to edge has no clear
  meaning. For a [full-bleed box](../../glossary.md#full-bleed-box) holding a centred column, set a box
  to [bleed](../../glossary.md#bleed) and put the column in it.
- **The page margin and page width are lengths**, not percentages: grid tracks and padding
  resolve percentages against different widths. `clamp()` and `vw` are fine.
- `sf-is-edge-*` only says a box touches the screen edge; the [theme](../../glossary.md#theme)
  decides the look. It adds no spacing.
