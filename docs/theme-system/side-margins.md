---
kind: spec
for: [theme, component, content, maintainers]
---

# Side margins and full-bleed

`sl-inset` is a stack whose children sit inside side margins. The inner edge of those
margins is **the line** — where content starts. `sl-bleed` on a direct child lets it span
the margins and reach the inset's edges; `sl-inset-line` on any element puts its content
back on the line.

<!-- begin class list: sl-bleed sl-inset-line -->

```text
sl-bleed        Reaches across its inset's side margins to its edges
                e.g. a full-width picture, a band
sl-inset-line   Puts its content back on the inset's line while its box spans the margins
                e.g. a band's words lined up with the page's text
```

<!-- end class list -->

```html
<div class="sl-inset">
	<h1>Title</h1>
	<!-- on the line -->
	<img class="sl-bleed" … />
	<!-- edge to edge -->
	<div class="sl-bleed sf-depth-1 sl-inset-line">
		<!-- background edge to edge, -->
		…
		<!-- content on the line -->
	</div>
</div>
```

**How wide the margins are**

- The outermost inset uses the page margin, `--sf-spacing_page` — a theme value for the
  room between the screen's side edges and content. The app uses the same room above the
  header and between the header, the page and the footer, so a page has no top or bottom
  room of its own to add. The editor shows its own bars in place of the header and footer, and
  while it's editable the page scrolls on until its last line sits under them; that room isn't
  the theme's.
- The page's content column stops growing at the page width, `--sf-width_page` — a theme
  value (default 80rem). Past it the column centres and the margins grow to fill the rest;
  bleeding children still reach the screen edges, and the line moves with the column. A
  very large length turns the limit off. Every page gets it; there is no per-page opt-out.
- Any plain inset starts a page: inside a box wider than the page width (a screen-wide
  card that isn't itself an inset), its content centres at the page width again.
- An inset that bleeds inside another carries the same margin, so they share one line.
  One that doesn't bleed sits inside the line, so its content moves in by another margin.
- An inset on a raised box (`sf-depth-1 sl-inset`, to depth 3) uses that box's own padding —
  whatever the theme gives it. One on depth 0, the page's surface, is a plain inset. The card looks unchanged, and its children can bleed to its edges.
  Everything inside lines up with the card instead of the page. The page width limit
  doesn't apply inside it: the card's column is its full width.
- Unless that box actually bleeds (a direct child of an inset): its edges are then the
  parent's edges, so the parent's line carries on through it. A coloured band
  (`sl-bleed sl-inset sf-depth-1`) keeps the page line. Where `sl-bleed` does nothing, the
  card keeps its own padding.

**Putting content on the line** — `sl-inset-line` sets the element's side padding so its
content starts on the line of the inset it sits in, whatever the box's own width. Use it
on something that already spans the full width: a bleeding child, or something that spans
the screen outside any inset (a tool bar). Outside any inset there is no page column, so
its content sits one page margin from the screen edge at any width. Common shapes:

| Want                                                     | Classes                                                                        |
| -------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Image or block edge to edge                              | `sl-bleed`                                                                     |
| Band, stack of content                                   | `sl-bleed sl-inset` (children can bleed again)                                 |
| Band or bar, row of controls                             | `sl-bleed sl-inset-line`                                                       |
| Scrolling table: starts on the line, scrolls to the edge | flush box `sl-bleed`, scroll area `sl-scroll-x sl-inset-line`                  |
| Screen-wide bar, content full width (a tool bar)         | `sl-inset-line`, outside any inset                                             |
| Screen-wide bar, content lines up with the page (a nav)  | wrapper `sl-inset` (sticky/edge classes go here), bar `sl-bleed sl-inset-line` |

A padded box between the line's owner and an `sl-inset-line` element adds its padding on
top — the content ends up one padding further in. A pinned edge (`sl-pin-*`) stays flush:
pinning wins over the line.

**A document in an inset.** The editor, the home page and the preview show a page's document
in the page shell, an inset. A collection's sheet is an inset too, its padding the margin.
Whatever shows a document decides whether it sits in an inset. The document's own blocks count
as the inset's children:

- They sit on its line, and one set to bleed reaches its edges.
- A band or bar keeps its content on the line, as in the table above.
- Outside an inset, a document has no margins of its own, so it can be shown anywhere.

**Rules**

- **Nothing is assumed.** A plain inset only reads the margin; only boxes that set their
  own padding publish one. Outside an `sl-inset`, `sl-bleed` does nothing.
- `sl-inset` arranges its children, so it takes no other arrangement (layout.md, "Layout primitives", "One arrangement per box").
- **Direct children only.** Bleed reaches the nearest inset. A document's own blocks count
  as its children.
- **The page margin and page width are lengths**, not percentages — tracks and padding
  resolve percentages against different widths. `clamp()` and `vw` are fine.
- `sf-is-edge-*` only says a box touches the screen edge; the theme decides the look
  (default: square the touching corners). It adds no spacing.
