---
kind: spec
for: [theme, component, content, maintainers]
---

# Side margins and full-bleed

This page covers an inset's side margins: how wide they are, how a box reaches past them to the
edges (full-bleed), and how a box lines its content up with them. The margins are room an inset
keeps at its sides, not CSS `margin`.

`sl-inset` is a stack whose children sit inside side margins. The inner edge of those margins is
**the line**: where content starts. `sl-bleed` on a direct child lets it span the margins and
reach the inset's edges; `sl-inset-line` on any element puts its content back on the line.

<!-- begin class list: sl-bleed sl-inset-line -->

```text
sl-bleed        Reaches across its inset's side margins to its edges
                e.g. a full-width picture, a full-bleed box
sl-inset-line   Puts its content back on the inset's line while its box spans the margins
                e.g. a full-bleed box's text lined up with the page's text
```

<!-- end class list -->

```html
<div class="sl-inset">
	<h1>Title</h1>
	<!-- on the line -->
	<img class="sl-bleed" src="hills.jpg" alt="Hills at dawn" width="1600" height="900" />
	<!-- edge to edge -->
	<div class="sl-bleed sf-depth-1 sl-inset-line">
		<!-- background edge to edge, -->
		…
		<!-- content on the line -->
	</div>
</div>
```

**How wide the margins are**

- The outermost inset uses the page margin, `--sf-spacing_page`: a theme value for the room
  between the screen's side edges and content.
- The page's content column stops growing at the page width, `--sf-width_page`, a theme value.
  Past it the column centres and the margins grow to fill the rest; bleeding children still
  reach the screen edges, and the line moves with the column. A very large length turns the
  limit off. Every page gets it; there is no per-page opt-out.
- Every plain inset applies the page width again: inside a box wider than the page width (a
  screen-wide card that isn't itself an inset), its content centres at the page width.
- An inset that bleeds inside another carries the same margin, so they share one line. One that
  doesn't bleed sits inside the line, so its content moves in by another margin.
- A raised box that is an inset (`sf-depth-1 sl-inset`, to depth 3) uses its own padding as the
  margin, whatever the theme gives it. The card looks unchanged, its children can bleed to its
  edges, and everything inside lines up with the card instead of the page. The page width
  doesn't apply inside it: the card's column is its full width. An inset on depth 0, the page's
  surface, is a plain inset.
- Unless the raised box itself bleeds (a direct child of an inset): its edges are then the
  parent inset's edges, so the parent's line carries on through it. A coloured band
  (`sl-bleed sl-inset sf-depth-1`) keeps the page's line. Where `sl-bleed` does nothing (no
  inset around it), the card keeps its own padding.

**Putting content on the line**: `sl-inset-line` sets the element's side padding so its content
starts on the line of the inset it sits in, whatever the box's own width. Use it on something
that already spans the full width: a bleeding child, or something that spans the screen outside
any inset (a toolbar). Outside any inset there is no page column, so its content sits one page
margin from the screen edge at any width. Common shapes:

| Want                                                     | Classes                                                                                   |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Image or block edge to edge                              | `sl-bleed`                                                                                |
| Band, stack of content                                   | `sl-bleed sl-inset` (children can bleed again)                                            |
| Band or bar, row of controls                             | `sl-bleed sl-inset-line`                                                                  |
| Scrolling table: starts on the line, scrolls to the edge | box with no padding `sl-bleed`, scroll area `sl-scroll-x sl-inset-line`                   |
| Screen-wide bar, content full width (a toolbar)          | `sl-inset-line`, outside any inset                                                        |
| Screen-wide bar, content lines up with the page (a nav)  | wrapper `sl-inset` (with `sf-is-sticky` and `sf-is-edge-*`), bar `sl-bleed sl-inset-line` |

A padded box around an `sl-inset-line` element adds its padding: the content ends up one padding
further in. In a scroll area that is also `sl-inset-line`, a pinned item (`sl-pin-*`) sits at the
scroll area's edge, not on the line: the scroll area drops the line's padding on that side.

**A document in an inset.** Whatever shows a document decides whether it sits in an inset (where
the app shows one: docs/editor.md, "Where a page is shown"). In one, the document's own blocks
count as the inset's children:

- They sit on its line, and one set to bleed reaches its edges.
- A band or bar keeps its content on the line, as in the table above.
- Outside an inset, a document has no margins of its own, so it can be shown anywhere.

**Rules**

- **Margins come only from an inset.** A plain inset reads the page margin; a raised box that is
  an inset passes its own padding on as the margin. Outside an `sl-inset`, `sl-bleed` does
  nothing.
- `sl-inset` arranges its children, so it takes no other arrangement (layout.md, "Layout
  primitives", "One arrangement per box").
- **Direct children only.** Bleed reaches the nearest inset. A document's own blocks count as its
  children.
- **A centred column doesn't bleed.** A reading column that spans edge to edge has no clear
  meaning. For a band holding a centred column, set a box to bleed and put the column in it.
- **The page margin and page width are lengths**, not percentages: grid tracks and padding
  resolve percentages against different widths. `clamp()` and `vw` are fine.
- `sf-is-edge-*` only says a box touches the screen edge; the theme decides the look. It adds no
  spacing.
