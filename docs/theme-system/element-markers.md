---
kind: spec
for: [theme, component]
---

# Element markers — `sf-element`

The element markers: what each is, how each is worn, what a marker carries and never carries,
and the test a new one must pass.

Class analog of a bare HTML element rule. HTML has some element categories baked in —
`<button>`, `<nav>`, `<table>`, `<mark>` — that themes decorate via bare element rules.
Real UI categories HTML forgot (chip, tag, counter) need class markers to give themes
something to decorate. Markers sit in their own cascade layer (`sf-element`, below
`sf-bundle`) so they behave the way HTML elements do — a baseline that bundles, variants
and states override predictably, without depending on source order to break ties.

<!-- begin class list: sf sf-chip sf-tag sf-status sf-counter sf-badge sf-menu-item sf-icon sf-single-line sf-text-block sf-switch sf-thumb sf-toast sf-drag-handle sf-swatch sf-avatar sf-field sf-scrim sf-content-frame -->

```text
sf                 Gives an HTML element the theme's look for that element
                   e.g. <button class="sf">
sf-chip            A small item standing for something a person entered, picked or can act on
                   e.g. an entered email address, a filter, a suggestion
sf-tag             A short label, for reading only, naming a category the item belongs to
                   e.g. "Recipe", "Draft guide"
sf-status          A short label, for reading only, saying what state something is in
                   e.g. verified, draft, failed
sf-counter         A short label, for reading only, holding a count
                   e.g. 3 unread, +2 more
sf-badge           A mark with nothing in it, saying there's something to look at; a count is a
                   counter
                   e.g. a new message, an update waiting
sf-menu-item       A row in a menu
                   e.g. a command, a link, a group's heading, a setting, a suggested option
sf-icon            Its content is one icon or picture, with no words
                   e.g. a close button's cross
sf-single-line     Its content is one line of words
                   e.g. a chip's or a button's label
sf-text-block      A <span> or <div> holding running text, which its element doesn't say
                   e.g. a tooltip's words
sf-switch          A control that turns one thing on or off
                   e.g. dark mode
sf-thumb           The part of a track that moves to show its value
                   e.g. a switch's knob, a slider's handle
sf-toast           A short message that appears over the page by itself and goes by itself
                   e.g. "Saved", "Couldn't connect"
sf-drag-handle     The part a person grabs to drag its item
sf-swatch          A sample of a colour
                   e.g. a colour to pick, a preview
sf-avatar          Stands for a person or thing by their initials, photo or icon
sf-field           A control a person types in or picks from a list in
                   e.g. a text box, a drop-down list, a text area
sf-scrim           Covers the page behind a modal, which can't be used while the modal is open
sf-content-frame   A frame round something a person works in that takes focus inside itself; the
                   frame stands for it, focus included
                   e.g. a code editor, an embedded page
```

<!-- end class list -->

How each is worn:

- A chip, a tag, a status and a counter are separate markers, so a theme can draw them alike or
  tell them apart. Each is worn with `sf-single-line`; a chip goes on any element, static on a
  `<span>` or with `sf` on a `<button>` or `<a>`.
- A badge over a box wears `sl-over`, the align words for its corner and `sf-is-overlay`
  (`placing-over.md`). A count there is a counter (`sf-counter sf-is-overlay`), so counts are
  styled in one place. A badge keeps the theme's size: a row or stack short of room doesn't
  squash it, as it has no content to hold it open.
- A menu row goes with `sf` on a `<button>`, `<a>` or `<summary>` (`button.sf-menu-item` refines
  the row), and without `sf` on a `<label>` or an `<li role="option">`, whose floor it is.
- `sf-icon` is worn by the icon, and by a box holding only an icon or picture. An icon takes the
  room of its text (1em) however large it is drawn (`--sf-icon_scale`), so a box holding one is
  no taller than one holding a line of words.
- `sf-text-block` is for a wrapper whose element doesn't already say it holds text; `<p>`,
  `<blockquote>` and `<li>` don't need it. The theme picks its line height.
- A switch is worn with `sf` on a `<button role="switch">`, which stays its floor. `sf-on-current`
  marks it on, and a thumb's track as on. A thumb may hold an icon.
- A toast is worn with `sf-depth-*`, `sf-is-overlay`, a loudness, and a variant for its kind. A
  drag handle wears `sf-depth-*` and `sf-is-overlay`.
- A swatch's and an avatar's width and height are the component's. An avatar may wear a variant for
  its colour.
- `sf-field` goes with `sf` on an `<input>`, `<select>` or `<textarea>`. A checkbox, radio or
  range wears `sf` alone.
- A scrim's place on the screen (fixed, over everything) is the component's.

**A marker only declares what's unique to the category.** Everything a chip and a card
have in common with any other element — background, elevation, density, hover, focus,
muted attention — already comes from depth, loudness, size, variants, states. The marker
carries only the _residual_ the composable axes can't express: a shape convention the
theme prefers for chips (square edges when the theme's default is round, or the reverse),
a colour treatment specific to counters, whatever the category demands after the axes have
done their work.

**Markers stack additively over the underlying element.** `<button class="sf sf-chip">`
wears both — `button.sf` provides the button baseline;
`button.sf-chip` compound refines chip-specific properties. A theme that hasn't defined the compound still produces a working button — the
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
  bare `<button>`'s rule setting `border-radius`: a residual the
  composable axes can't express.
- **`sf-menu-item` — accepted.** A menu's rows are buttons, links, group
  headings, labels holding a control and options; HTML has `<menu>` and `<li>` but no element for the
  row you press inside an item, and a theme can't style "inside a menu". Rows often want
  corners and an edge of their own, as chips do, and a label row needs a floor: the bare
  marker gives it a button's, so its words line up with the other rows'. How a row sits (it
  fills its line) is arrangement, the menu's component's. A theme that restyles rows does it
  for each element and for the bare marker, or a label row can differ from the rest, as a
  static chip can from a pressed one.

If a marker ends up with zero rules after the axes cover the general case, the marker
isn't earning its keep — collapse it back into the axes. The exception is a component's
own marker: the axes may cover its default look, but a theme
still needs a name to style that component by, so the marker may start with no rules as
that hook.

**Rules combine on one element, never "inside X".** A theme rule is an element plus the
classes and states on that same element — no ancestor selectors. When a component needs
a category-specific look, it puts the category on the element itself: an HTML element
where one exists (`menu.sf-is-nested` — a nested group in a menu), else a marker
(`sf-tree.sf-is-nested`, once trees exist). Themes stay "this element with these classes
looks like this", which a theme editor can show.
