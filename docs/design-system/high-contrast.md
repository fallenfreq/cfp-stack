---
kind: spec
for: [theme, component]
---

# High contrast

In [high contrast](../glossary.md#high-contrast) (Windows' forced colours) the browser swaps every
colour for the person's own and keeps only lines and text: [fills](../glossary.md#fill), tints and
shadows go. The colours are the person's, so a [theme](../glossary.md#theme) has nothing to say
there: the app's [fixed CSS](../glossary.md#fixed-css) has rules for it, the same for every theme,
in the last [cascade layer](../glossary.md#cascade-layer) (`high-contrast`), based on what the
classes mean:

- `sf-on-current` and `sf-on-selected` take the person's selection colours, as the system's own
  lists and tabs show them: the fill in `Highlight`, and everything the browser would draw in the
  text colour (text, icons, borders, lines), on the element and everything inside it, in
  `HighlightText`. Shadows and tints go; the border goes transparent, so the fill reaches the
  edge. The browser leaves these elements alone (`forced-color-adjust: none`), as it would draw a
  [backplate](../glossary.md#backplate) in the background colour behind the text, hiding it on
  the fill, so these rules do its job instead. Focus shows as the outline in the text colour,
  outside the fill; on an element with a line round it (`sf-is-error`, `sf-is-warning`,
  `sf-on-targeted`), which lies over the fill, focus is a ring outside the line.
- `sf-thumb` is drawn in the text colour (`CanvasText`). When it's
  [current](../glossary.md#current) (a switch that is on), it sits on the selection fill, so it
  takes the selection colours the other way round, its icon in `Highlight`: a switch that is on
  looks different from one that is off, and its icon shows.
- `sf-swatch` keeps its colour, as the colour is its content. Its border and focus outline take
  the text colour; its focus outline keeps its [outline offset](../glossary.md#outline-offset)
  (`--sfx-line-gap`) and has no ring, and the hover outline isn't drawn. What a theme draws on a
  swatch (`::before`, `::after`, its children) takes the person's colours, so anything meant to
  show there is drawn with a border or outline, not a shadow.

Elsewhere keyboard focus needs no rule: outlines are kept, and Chrome draws a focused element's
outline in the person's highlight colour, so focus still shows on an element whose outline is its
line. Nothing else gets a rule there, as on most sites: hover, pressing, dragging, tints,
`sf-on-ancestor`.
