---
kind: app
for: [maintainers]
---

# The editor

The editor exposes the content-author surface — picker controls translate to `sf-` and
`sl-` classes on `node.attrs.class`. Component-author and theme-author surfaces live
outside the editor.

**A page is saved as TipTap's JSON** (`getJSON()`), made from its written form, the HTML
(docs/theme-system/page-format.md, "A page's form").

**The site's frame** puts the page margin (`--sf-spacing_page`) above the site's header and
between the header, the page and the footer, as at the page's sides, so a page adds no top or
bottom room of its own. The editor shows its own bars in place of the header and footer, and
while the page is editable it scrolls on until its last line sits under them; that room isn't
the theme's.

**The editor's screen** (owner, 2026-11-20) is full screen, as page editors' are (WordPress's
since 5.4, Squarespace, Webflow): the site's header and footer go (the route's `editor` meta),
and its top bar has two rows at every width, so each control has one place a phone and a desktop
share. The page's row holds Exit, the name, the warnings, Save, Code view and "⋮"; the node path
has the second row to itself, as wide as the screen. Exit opens the page the editor was opened
from, as a link does, so the Leave question always applies; with none, home. Save says how the
page stands in words ("Save", "Saving…", "Saved") and shows only to whoever could save. The
editors scroll the line being written clear of the bar (`scrollClearOfEditorTopBar.ts`).

The page's row is on the page's surface (depth 0), padded by its size; the path's row is a bar
(depth 1) dividing it from the page, white in light (owner, 2026-11-28). The page's Cards (depth 1) scroll under the path's row, the same shade: its stuck line and
soft shadow lift it off them (owner, 2026-11-28). It was depth 2, a layer above them, which put its
coloured words on the menu shade and let the ⋮ menu blend into it.

Exit is an arrow back, not ✕, which reads as closing and throwing away (owner, 2026-11-21). Where
the page's row is narrow (`xs`, a phone), the warnings and Code view go into "⋮", as the site's
nav puts its links in a menu, so the name keeps its room in any theme; "⋮" then wears a mark
(`SfBadge`). The badge is the mark's own component, not the menu's, so anything can wear one
(owner, 2026-11-21). The mark is a dot in the warnings' colour, as apps mark a "⋮" with something
in it; the number is the menu's first item. A count from two figures grew back over the narrow
dots (owner, 2026-11-27). The dot sits on the top end corner, so the page's row is a size up
(`sf-size-xs`, the path's `sf-size-2xs`): its padding gives the dot room under the top of the
screen, as the theme's own padding beats any the bar could add (owner, 2026-11-27).

Changes not yet saved show as a mark on the page's name, as editors mark an edited document by its
name; Save keeps one quiet look and says how the page stands in words ("Save", "Saving…",
"Saved"), which screen readers hear. A filled Save wasn't wanted as the sign, and a coloured
mark could read as "saved". The name's box is as wide as the name, and the mark follows it on
its line, centred, a gap after the box, as editors put an unsaved dot after a file's name; on the
box's corner it sat on the box's edge (owner, 2026-11-27). Cmd+S (Ctrl+S) saves too, from
anywhere in the editor; Save stays in the bar for touch screens
(owner, 2026-11-22).

A tool changes a block's settings in place (`updateAttributesAt`), never by writing the block
anew, so a block selected whole stays selected and keeps its other settings; only a change of the
block's kind replaces it. A block inside a line (an icon, a span block) too. A lint rule keeps it
so (`client/eslint.config.js`).

**Enter keeps a block's classes.** The line it makes wears the classes of the block it splits, not
its id, so the line after a heading with an `sf-heading-*` class gets it too.

- **A copy's edges** (`copyAndPaste.ts`): a span block at an edge that the copy holds words of
  goes in whole, as part of bold text pastes bold; one it holds nothing of is left out. A click
  just after an icon puts the cursor inside it, at its end, and a copy from there held the icon
  empty.

Every kind of block can be selected whole, none is marked not selectable: Undo and Redo bring a
block selected whole back as one only if its kind is selectable, and the app selects every kind
whole (a frame click, a crumb, a drop).

- **The editor** runs every rule that can break on a page, on its blocks, their own style and
  the styles their text and inline blocks are written with, after each change. A block a rule
  names wears `sf-is-error` for a problem or `sf-is-warning` for a suggestion, and a selected
  block wears `sf-on-targeted`, so the theme draws both (the root theme: the block's line in
  the error or warning colour, dashed or dotted, thick while targeted; docs/theme-system/root-theme/parts.md, "Line parts"). The editor
  draws no look of its own:
  every theme can make its warnings fit. Its Attributes panel lists why, above the rows
  where most are fixed, with the classes the block wears by itself, which no row shows, so a
  warning appears or goes as the class row's change applies. The node path shows the blocks
  around the cursor that have one, and the top bar's count goes to the next. The Attributes
  button, the path's crumbs and the count each take the colour of the warnings they point to, as
  a block's line does: the error colour where a problem is among them, the warning colour for
  suggestions alone. Warnings are for
  the person editing: a save never waits for them or stops on them, and nothing checks a page
  on the server when it's saved.

**Where a page is shown.** The editor, the home page and the preview show a page in the page shell
(`SfPageShell`), so a page is edited as it sits there. A collection's sheet (`StackableSheet`) is
an inset whose margin is its padding, so a page there sits on the sheet's line and bleeds to its
edges.

**The tools offer the theme's values only**: the colour tools its colours, Corners its sizes, the
text tools its looks (docs/theme-system/page-format.md, "Theme values, or a value of its own"). If
free colours are ever wanted, they're a tool of their own, not part of the theme's colour tools.
No tool writes a value into a block's style: a pick replaces a value of the block's own that it
would override, and keeps the rest.

- **Colours**: the tools keep a theme colour as its names, the colour's and its see-through
  step's (`primary-5`, `3`), from the class they read to the class they write, so nothing is
  turned into a colour value and read back: a class the theme makes no colour for
  (`sf-color-brand`) is written back as it came, and a see-through step needs no theme tokens to
  be kept. Every colour is offered in the colour tools by its own name, one that points at
  another included (the brand, the inks, the page's surface, the border colour), with classes
  that read it, so an author's choice follows a theme that points it elsewhere later. A colour
  with a strength of its own (`--sf-border_color`'s is `--sf-border_alpha`) is offered at that
  strength, which a strength class still changes.
- **Text**: a pick sets only its own looks and keeps the others: a theme colour picked over a
  pasted red shows, and a size picked keeps a pasted font. `font` isn't a property the looks set,
  so no pick takes it out: it's taken off in the code view.
- **Corners**: the row is "none", then the theme's sizes (`sf-radius-0` … `sf-radius-full`).
  None takes the setting off, so the block's corners are the theme's for it: a Card's are rounded
  (8px in the default theme), a paragraph's square, and a theme change reaches them. 0 is square
  whatever the theme does for the block: a Card set to 0 stays square. A corner size of the
  block's own makes the tool say "Not a theme size", as it does for a size class the theme doesn't
  have; picking a size or none replaces it. The tool doesn't read the size's value, so any way of
  writing one (a single corner, logical corners, oval corners) is kept whole, and `0` or a theme
  size written in the style says "Not a theme size" too, as the colour tools say of a colour in a
  block's style.

**The code view refuses what isn't the page's form**, saying what to write: other attributes on a
span (`title`, `data-*`); a mark whose words didn't all come out inside what was written for it
("… Put the looks on one span.", "…: inline code takes no looks." or "…: inline code takes no
other formatting."); and a look on other formatting, saying where it goes: on a span around bold,
none on inline code (docs/theme-system/page-format.md, "Looks inside looks").
