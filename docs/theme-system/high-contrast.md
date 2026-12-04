---
kind: spec
for: [theme, component]
---

# High contrast

In high contrast (Windows' forced colours) the browser swaps every colour for the person's own
and keeps only lines and words: fills, tints and shadows go. The colours are the person's, so a
theme has nothing to say there: the app adds fixed rules for every theme, in the last layer
(`high-contrast`, `api/src/domain/css/highContrast.ts`), off what the classes mean:

- `sf-on-current` and `sf-on-selected` take the person's selection colours, as their own lists
  and tabs show them: the fill in `Highlight`, and all the browser would draw in the text colour
  (words, icons, edges, lines), inside too, in `HighlightText`. Shadows, tints and the glow go; the
  edge goes clear, so the fill reaches it. The browser leaves them alone
  (`forced-color-adjust: none`), as it would draw a plate in the background colour behind the
  words, hiding them on the fill, so these rules do its job instead. Focus is the outline in the
  text colour, outside the fill; with a line (`sf-is-error`, `sf-is-warning`, `sf-on-targeted`),
  which lies on the fill, it's a ring outside the line.
- `sf-thumb` is drawn in the text colour (`CanvasText`). On, it sits on the selection fill, so it
  takes the selection colours the other way round, its icon in `Highlight`: a switch on and off
  differ, and its icon shows.
- `sf-swatch` keeps its colour, as it is the content. Its edge and focus outline take the text
  colour; focus keeps the swatch's gap and no ring, and the pointer's line is let go. What a
  theme draws on a swatch (`::before`, `::after`, its children) takes the person's colours, so a
  mark meant to show there is drawn with a border or outline, not a shadow.

Elsewhere keyboard focus needs no rule: outlines are kept, and Chrome draws a focused element's
outline in the person's highlight colour, so one whose outline is a line still shows focus. The
rest is let go there, as on most sites: hover, pressing, dragging, tints, the glow, cards' and
modals' edges, `sf-on-ancestor`.
