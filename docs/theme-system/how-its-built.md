---
kind: built
for: [maintainers]
---

# How it's built

The CSS (collapse.md) is generated from the theme's breakpoints (the collapse layer in
`generateCss.ts`); the lists it reads are in `shared/layouts.ts` (`COLLAPSE_HOSTS`, `COLLAPSE_PREFIX`,
`COLLAPSING_LAYOUTS`, `COLUMN_LAYOUTS`, `HIDE_PREFIX`, `SHOW_PREFIX`) and `slLayout.ts` (`SIZED_BY_CONTENT_SELECTOR`,
`widthBands`).

TipTap puts two boxes between the inset and the blocks (side-margins.md, "A document in an
inset"), so it works differently underneath
(`slLayout.ts`, `slCombined.ts`). The box TipTap mounts the document in wears `page-content`
and must be the inset's own child. `PageContent` adds the class; a component that uses
TipTap's `EditorContent` directly adds it itself. The document pads itself to the line. A bleeding block
pulls out of that padding to the width of TipTap's box around the document, which is
measured. A block that is both `sl-center` and `sl-bleed`, a Centre block set to bleed
included, goes edge to edge instead of staying centred. That combination isn't supported
(validator-rules.md, "no-bleeding-center").
