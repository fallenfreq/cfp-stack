---
kind: spec
for: [theme, component]
---

# Element markers — `sf-element`

Class analog of a bare HTML element rule. HTML has some element categories baked in —
`<button>`, `<nav>`, `<table>`, `<mark>` — that themes decorate via bare element rules.
Real UI categories HTML forgot (chip, tag, counter) need class markers to give themes
something to decorate. Markers sit in their own cascade layer (`sf-element`, below
`sf-bundle`) so they behave the way HTML elements do — a baseline that bundles, variants
and states override predictably, without depending on source order to break ties.

```text
sf-chip          compact unit standing for an input, attribute or action — an
                 entered item, a filter, a choice, a suggestion. Any element:
                 static on a <span>, or with sf on a <button> / <a>
sf-tag           short read-only label naming a category the item belongs to
sf-status        short read-only label saying what state something is in
sf-counter       short read-only label holding a count (3 unread, +2 more).
                 The four compact units are separate element types, so a theme
                 can draw them alike or tell them apart. Worn with
                 sf-single-line
sf-badge         a mark saying there's something there to look at, with nothing
                 in it, in the line where it's written; over a box with sl-over
                 (placing-over.md). A count there is a counter
                 (sf-counter sf-is-overlay), so counts are styled in one place.
                 It keeps the theme's size: a row or stack short of room
                 doesn't squash it, as it has no content to hold it open
sf-menu-item     a row in a menu: a command, a link, a group's heading, a
                 setting (a label holding its control), or an option in a list
                 of suggestions. With sf on a <button>, <a> or <summary>
                 (button.sf-menu-item refines the row); without sf on a <label>
                 or an <li role="option">, whose floor it is
sf-icon          content is a single icon (font icon or SVG) or picture, no
                 words: worn by the icon, and by a box holding only an icon or
                 picture. An icon takes the room of its text (1em) however large
                 it is drawn (--sf-icon_scale), so a box holding one is no taller
                 than one holding a line of words.
                 line-height:1 removes leading so padding drives vertical spacing
sf-single-line   content is a single line of text. line-height:1 removes the
                 half-leading that would otherwise inflate vertical spacing
sf-text-block    non-semantic wrapper (<span>/<div>) holds text — declares
                 text-holder intent for containers whose HTML tag doesn't
                 already imply it. Theme picks the leading
sf-switch        on/off switch track — worn with sf on a <button role="switch">,
                 which stays the floor; adds the pill shape and knob gap
sf-thumb         the knob that moves along a track (switch knob, custom slider
                 handle); may hold an icon. sf-on-current when its track is on
sf-toast         a short message that pops up over the page and goes by itself —
                 worn with sf-depth-*, sf-is-overlay, a loudness and a variant for
                 its kind. The hook a theme styles toasts by; its own default is
                 bold text, since a toast is glanced at
sf-drag-handle   drag affordance — dim at rest, accents to primary on hover
                 and while dragging
sf-swatch        small colour-surface tile — palette chip, preview.
                 Theme decides border/radius/padding; consumers set width/height
sf-field         editable form-control chrome shared by input/select/textarea —
                 border, radius, font, padding-bridge
sf-scrim         modal backdrop — darkening + blur overlay for dialogs/modals.
                 Chrome only; consumer owns positioning (fixed, inset:0, z-index)
sf-content-frame frame around focusable content that itself is not focusable —
                 third-party editor wrappers, contenteditable containers, iframe
                 hosts. Border + :focus-within primary-border response
```

**A marker only declares what's unique to the category.** Everything a chip and a card
have in common with any other element — background, elevation, density, hover, focus,
muted attention — already comes from depth, loudness, size, variants, states. The marker
carries only the _residual_ the composable axes can't express: a shape convention the
theme prefers for chips (square edges when the theme's default is round, or the reverse),
a colour treatment specific to counters, whatever the category demands after the axes have
done their work.

**Markers stack additively over the underlying element.** `<button class="sf sf-chip">`
wears both — `button.sf` provides the button baseline;
`button.sf-chip` compound refines chip-specific properties (r-3 shape, tighter alpha
border). A theme that hasn't defined the compound still produces a working button — the
element rule is always the floor. Markers never replace the underlying identity; they
add and refine.

Elements without a baseline in the vocab (e.g. `<span>`) wear a marker without any `sf`
membership marker, because a span has no baseline to admit: `<span class="sf-tag">` is
styled by the marker's own rules, which are the floor in that case.

**What a marker never carries: arrangement.** Whether text wraps, how an element sits
among its neighbours, and what makes a box a box (`display: inline-block` so a span's
padding applies) are the same under every theme. Wrapping belongs to the parent's layout
(`sl-*`) or the component; structural display goes in the fixed reset. A theme that could
change them would reflow the page.

**Admission test:** after depth + loudness + size + variant + state have applied, is there
anything left that's specific to this category?

- **`sf-card` — rejected.** `sf-depth-1 sf-loudness-*` already produces card. Nothing
  category-specific remains, so a marker would just be an alias for a class combination
  authors can write directly. Categorising for its own sake earns nothing.
- **`sf-chip` — accepted.** Chips typically want a shape distinct from whatever the theme
  gives bare buttons (pill when buttons are square, or square when buttons are pill) —
  a category-specific choice not derivable from depth/loudness/size. Same shape as
  bare `<button>`'s rule setting `border-radius: var(--sf-radius-2)`: a residual the
  composable axes can't express.
- **`sf-menu-item` — accepted** (owner, 2026-11-29). A menu's rows are buttons, links, group
  headings, labels holding a control and options; HTML has `<menu>` and `<li>` but no element for the
  row you press inside an item, and a theme can't style "inside a menu". Rows often want
  corners and an edge of their own, as chips do, and a label row needs a floor: the bare
  marker gives it a button's, so its words line up with the other rows'. How a row sits (it
  fills its line) is arrangement, the menu's component's. A theme that restyles rows does it
  for each element and for the bare marker, or a label row can differ from the rest, as a
  static chip can from a pressed one.

If a marker ends up with zero rules after the axes cover the general case, the marker
isn't earning its keep — collapse it back into the axes. The exception is a component's
own marker (`sf-toast` began this way): the axes may cover its default look, but a theme
still needs a name to style that component by, so the marker may start with no rules as
that hook.

**Rules combine on one element, never "inside X".** A theme rule is an element plus the
classes and states on that same element — no ancestor selectors. When a component needs
a category-specific look, it puts the category on the element itself: an HTML element
where one exists (`menu.sf-is-nested` — a nested group in a menu), else a marker
(`sf-tree.sf-is-nested`, once trees exist). Themes stay "this element with these classes
looks like this", which a theme editor can show.
