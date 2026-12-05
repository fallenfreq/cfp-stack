---
kind: root-theme
for: [theme, maintainers]
---

# The root theme

The root theme's looks and values, in light and dark, with the reason for each: its surfaces and
padding, its colours' inks and words, edges and corners, the page's margin and width, how a box
looks in each context and state, scroll areas, and what high contrast takes away. Its own `--sfx-`
parts, which a theme built on it follows, are in parts.md.

**Surfaces.** Depth 0 is the page's surface (`--sf-surface_page`), the shade of the neutral
range (shade 0 the end away from the text) that whatever isn't on a depth reads too: the page, a
focus ring's gap. Light and dark show height differently, as light and dark
themes usually do, so the root theme's depth rules say light's shades and the dark theme's own
rules say dark's; a depth's shade is read only by its rules, so it needs no token.

- Light, as apps usually are: a grey page (shade 2, `#f4f4f5`), and everything raised off it white
  (shade 0), each depth lifted by its shadow; what floats also has an edge, as it can sit over a
  white card ("Floating boxes"). Fields are white. Words only ever sit on white or the page, so a
  colour's words that read on the page read everywhere. Darker greys are for lines and fills.
- Dark: the page is shade 1 (`rgb(26,32,40)`), as a black page is harsh; depths 1 and 2 each a
  step lighter (shades 2 and 3; 1.24, 1.16 between neighbours), as shadows barely show on dark,
  so its shadows are also stronger (40%); depth 3 takes depth 2's shade. Fields are the page's
  colour.

A surface on a surface isn't held to a contrast; a control's edge is, and a field has its 3:1 edge.

**Chrome padding**: every `sf-depth-*` pads itself by `--sf-padding`, which its size sets
(`sf-size-*`). Depths 1 to 3 default it to a card's; depth 0, the page's surface, has no default,
as a page isn't padded unless a size asks, and an inset on it is a plain inset, the page's margin
at its sides, its size padding only its top and bottom.

**Inks**: where an ink equals its fill, the root theme points it at the fill, so a theme that
changes the fill moves the ink with it. Pointing works because the theme class sits on `<html>`
with `:root`, so `var()` resolves with the active theme's values.

**Words on a fill** (`fg_on_*`) are dark where white falls short of 4.5:1 on it (the brand,
warning and success), as most systems do, and white on danger and info.

**Danger** is crimson, so it doesn't look like the brand.

**Coloured words** are neither a colour's fill nor its ink: each colour's words are the colour
mixed half with the text colour, chroma doubled
(`oklch(from color-mix(in oklab, <colour> 50%, <text>) l calc(c * 2) h)`), which reaches 4.5:1 on
the page in both themes; dark's red takes 40%, to reach it on a menu. The brand's words (links in
running text, `sf-variant-primary` and `-featured`, `sf-on-current`, `sf-on-selected`,
`sf-on-ancestor`) take the same rule; plain lilac on white is 2.04:1. A menu's parent item
(`sf-on-ancestor`) shares the current item's words without its tinted box, so plain, parent and
current still differ; the brand faded to 70% is 1.53:1 on the light header.

**A variant on a box** steps up with loudness: a variant alone colours the text,
`sf-loudness-2` gives it a tint and a border in that colour with the text around it,
`sf-loudness-3` fills it solid with the matching `fg_on_*` text. The loudness-2 shades are solid:
the colour mixed into a base each theme picks, so they look the same on any surface. One colour
value per role serves both modes. Hover and press step each fill a little further without losing
it. A floating or contained box keeps its fill (parts.md, "Fill parts"): the tint is solid, so the
page doesn't show through, and a floating tint keeps its depth's shadow (read through
`--sfx-depth-shadow`).

**Quiet is a shade of the text around it.** Quiet text, quiet icons and hover and press tints
(except on a tinted box or one that is on, which step up their colour's tint) are made from the
text colour where they sit (`currentColor`), not from the theme's `fg_primary`. So a quiet close
button on a solid red box is a faded version of that box's white text, and on a card a faded
version of the card's text. Each box sets only its own text colour: a solid fill its `fg_on_*`, a
`sf-depth-*` surface the theme's `fg_primary`, so a card inside a coloured box has normal text
again. No rule redefines a theme token. Quiet passes its strength rather than a colour (parts.md,
"Text parts"), which a colour's words don't read, and hover passes full strength.

**Edges** follow what they're for. A field and the code box (`sf-content-frame`) at rest: the
text colour at 60%, as an empty field has nothing else to show it's there, so its edge needs 3:1
(light 4.08, dark 6.05). Ordinary buttons and chips: the text colour at 30%, which is looks, as
their words mark them out. Dividers, boundaries (a border on each side `sf-boundary-*` names),
cards, tables and a stuck bar's line: the border colour at the border's strength, as they only
separate. The root theme's border is the text colour at 16%
in light (about 1.36:1; 12% read as washed out on the grey page) and 12% in dark: a faint text
colour darkens or lightens whatever it's on by the same amount, so a line reads alike on the page,
a bar, a menu and a dialog, where a fixed grey vanishes on a menu or is too strong on a bar. A
theme can set a fixed colour at full strength instead. A loud button's and a loud chip's faint
edge is its words' colour (`--sf-fg_inverted`) at 40% and 30%: its fill is the text colour, so an
edge in the text colour would vanish into it. It's the fill's border part, so a loud button
floating or contained keeps it, as a tint keeps its coloured border (parts.md, "Fill parts"). A
swatch's edge is the border colour at 20%, so a white swatch shows on white.

**Corners**: a button's are `--sf-radius-2` and a chip's `--sf-radius-3`; a chip on a
`<button>` or `<a>` keeps its own over the element's.

**The page margin** is the `lg` space step, 24px, so a layout straight in an inset stacks 48px
late (collapse.md, "Which box is the container"). **The page width** is 80rem.

**Bands**: a box flush with the page's edge on both sides (`sf-is-edge-left sf-is-edge-right`)
is a band, part of the page's ground rather than lifted off it, so the root theme gives it no
shadow; its colour against the page marks it out. One flush on one side only (a side panel) keeps
its shadow, and a stuck bar its stuck shadow.

A box's corners that touch the screen's edge (`sf-is-edge-*`) are square, but a box flush on
three sides keeps its depth's corners on the fourth.

**Stuck bars**: a stuck bar (`sf-is-sticky`) gives up its depth's all-round shadow for a line
under it in the border colour and a soft shadow below (`0 10px 32px -12px`, the theme's shadow
colour), so it lifts off what scrolls under it, a Card the same shade as the bar included. The
edge is the theme's.

**Floating boxes**: the root theme draws a box over content (`sf-is-overlay`) solid, its depth's
surface, with no blur: see-through with a blur behind is one more look to balance. Under the
pointer it keeps its surface, with the hover's tint over it, as the tint alone would let what it
floats over show through. A surface that floats (a depth and `sf-is-overlay` together; neither
says it alone) has an edge, as it can sit over a surface its own colour: a 1px border in the
border colour, which takes the place of a box's own (a floating button's), so nothing floating has
two lines round it; a tint keeps its coloured one. What floats with no surface of its own (a
caption over an image, a mark over a box) has none, nor does a box over the page that doesn't
float (a modal, over its backdrop). One contained in another (the drag handle in the toolbar's
slot) has no surface or edge of its own.

**Contained boxes** (`sf-is-contained`) drop their own chrome (its surface and border), since the
parent already delineates, never a fill or a tint's border (parts.md, "Fill parts").

**Picked and targeted**: picked draws a tint, as being on does (parts.md, "Fill parts"), and
targeted the line (parts.md, "Line parts"), so an element can show both.

**Scroll areas**: `sl-scroll-x` hides its scrollbar; `sl-scroll-y` keeps the browser's. A side
with hidden content fades out over 60px (a mask on the scroll area). A pinned element turns
solid, its depth's surface, and casts a shadow onto the content passing under it. A framed scroll
area that scrolls sideways shows an arrow on the frame's edge. An edge that holds a pinned element
drops its fade and its arrow: the fade would cover the pinned element, which already shows content
passing under it.

**High contrast** (docs/theme-system/high-contrast.md): the glow round a box with a fill that is on
or picked goes, and so do cards' and modals' edges, which are their shadows and shades.
