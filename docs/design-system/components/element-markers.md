---
kind: spec
for: [theme, component]
---

# Element markers

The [element markers](../../glossary.md#element-marker): what each is, how each is worn, what a
marker carries and never carries, and the test a new one must pass.

A marker is a class that does what an [element selector](../../glossary.md#element-selector) does,
for a kind of thing HTML has no element for. HTML has elements for some kinds of thing, such as
`<button>`, `<nav>`, `<table>` and `<mark>`, and [themes](../../glossary.md#theme) style them with
element selectors. Kinds of thing UIs often have that HTML lacks (a chip, a tag, a
[counter](../../glossary.md#counter)) need a class, a marker, for themes to style them by. Markers
have a [cascade layer](../../glossary.md#cascade-layer) of their own (`sf-element`, below
`sf-bundle`), so they act as HTML elements do: they give a [base style](../../glossary.md#base-style)
that [bundles](../../glossary.md#bundle), [variants](../../glossary.md#variant) and
[state classes](../../glossary.md#state-class) override predictably, without depending on which rule
is written last to settle a tie.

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
sf-icon            Its content is one icon or picture, with no text
                   e.g. a close button's cross
sf-single-line     Its content is one line of text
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
  tell them apart. Each is worn with `sf-single-line`; a chip goes on any element: on a `<span>`
  when it can't be pressed, or with `sf` on a `<button>` or `<a>`.
- A [badge](../../glossary.md#badge) over a box wears `sl-over`, the align words for its corner and
  `sf-is-overlay` (`placing-over.md`). A count there is a counter (`sf-counter sf-is-overlay`), so
  counts are styled in one place. A badge keeps the theme's size: a row or stack short of room
  doesn't squash it, as it has no content to hold it open.
- A menu row goes with `sf` on a `<button>`, `<a>` or `<summary>` (a
  [compound selector](../../glossary.md#compound-selector) such as `button.sf-menu-item` refines the
  row), and without `sf` on a `<label>` or an `<li role="option">`, whose base style it is.
- `sf-icon` is worn by the icon, and by a box holding only an icon or picture. An icon takes the
  room of its text (1em) however large it is drawn (`--sf-icon_scale`), so a box holding one is
  no taller than one holding a line of text.
- `sf-text-block` is for a wrapper whose element doesn't already say it holds text; `<p>`,
  `<blockquote>` and `<li>` don't need it. The theme picks its line height.
- A switch is worn with `sf` on a `<button role="switch">`, whose button rules stay its base
  style. `sf-on-current` marks a switch that's on, and a thumb whose track is on. A thumb may hold
  an icon.
- A toast is worn with `sf-depth-*`, `sf-is-overlay`, a [loudness](../../glossary.md#loudness), and
  a variant for its kind. A drag handle wears `sf-depth-*` and `sf-is-overlay`.
- A swatch's and an avatar's width and height are the component's. An avatar may wear a variant
  for its colour.
- `sf-field` goes with `sf` on an `<input>`, `<select>` or `<textarea>`. A checkbox, radio or
  range wears `sf` alone.
- A scrim's place on the screen (fixed, over everything) is the component's.

**A marker only declares what's unique to the category.** Everything a chip or a card shares with
any other element (its background, how raised it looks, its size, hover, focus, asking for less
attention) already comes from the [depth](../../glossary.md#depth),
[loudness](../../glossary.md#loudness), size, [variant](../../glossary.md#variant) and
[state classes](../../glossary.md#state-class). The marker carries only what's left, which those
classes can't say: the corners the [theme](../../glossary.md#theme) wants for chips (square when its
default is round, or the reverse), a colour of a [counter](../../glossary.md#counter)'s own,
whatever the kind of thing still needs once those classes have done their work.

**Markers stack additively over the underlying element.** `<button class="sf sf-chip">` wears
both: `button.sf` gives the button's [base style](../../glossary.md#base-style), and the
[compound selector](../../glossary.md#compound-selector) `button.sf-chip` refines what's a chip's
own. A [theme](../../glossary.md#theme) without that compound selector still makes a working button,
as the element's rule is always the base style. A marker never replaces what the element is; it
adds and refines.

An element the [vocabulary](../../glossary.md#vocabulary) gives no base style (a `<span>`) wears a
marker without the `sf` class, as a span has no base style for `sf` to give it:
`<span class="sf-tag">` is styled by the marker's own rules, which are its base style.

**What a marker never carries: arrangement.** Whether text wraps, how an element sits among its
neighbours, and what makes a box a box (`display: inline-block`, so a span's padding applies) are
the same under every [theme](../../glossary.md#theme). Wrapping is the parent's layout's (`sl-*`) or
the component's; the display that makes a box goes in the [fixed CSS](../../glossary.md#fixed-css)'s
reset. A theme that could change them would reflow the page.

**Admission test:** once the [depth](../../glossary.md#depth), [loudness](../../glossary.md#loudness),
size, [variant](../../glossary.md#variant) and [state classes](../../glossary.md#state-class) have
applied, is anything left that's specific to this kind of thing?

- **`sf-card` — rejected.** `sf-depth-1 sf-loudness-*` already makes a card. Nothing specific to
  cards is left, so a marker would only be another name for classes authors can write themselves.
  A category of its own earns nothing.
- **`sf-chip` — accepted.** Chips often want corners unlike those the
  [theme](../../glossary.md#theme) gives a plain button (a pill when buttons are square, or square
  when buttons are pills): a choice for chips alone, which [depth](../../glossary.md#depth),
  [loudness](../../glossary.md#loudness) and size can't make. It's the same kind of rule as a `button`
  [element selector](../../glossary.md#element-selector) setting `border-radius`: what's left that
  those classes can't say.
- **`sf-menu-item` — accepted.** A menu's rows are buttons, links, group headings, labels holding
  a control, and options; HTML has `<menu>` and `<li>` but no element for the row you press inside
  an item, and a [theme](../../glossary.md#theme) can't style "inside a menu". Rows often want
  corners and an edge of their own, as chips do, and a label row needs a
  [base style](../../glossary.md#base-style): the rule for the marker alone gives it a button's, so
  its text lines up with the other rows'. How a row sits (it fills its line) is arrangement, the
  menu's component's. A theme that restyles rows does it for each element and for the marker
  alone, or a label row can differ from the rest, as a chip that can't be pressed can from one
  that can.

If a marker has no rules left once the [depth](../../glossary.md#depth),
[loudness](../../glossary.md#loudness), size, [variant](../../glossary.md#variant) and
[state classes](../../glossary.md#state-class) cover the general case, it isn't earning its keep:
drop it, and leave the look to those classes. The exception is a component's own marker: those
classes may cover its default look, but a theme still needs a name to style that component by,
so the marker may start with no rules, as that hook.

**Rules combine on one element, where they can.** A [theme](../../glossary.md#theme)'s rule favours
an element and the classes and states on that same element over an element picked out by one
it's inside (a descendant or child [combinator](../../glossary.md#combinator)). The known
exceptions: `sf-divide-*`, whose rules are for the children it sets apart
(corners-lines-shadows.md, "Divide"); and a [pinned](../../glossary.md#pinned) element while content passes under it, picked out inside
its [scroll area](../../glossary.md#scroll-area)'s `sf-is-overflow-*` (scroll-areas.md, "Theme
author"). When a component needs a look for one kind of thing, it puts that kind on the element
itself: an HTML element where one exists (`menu.sf-is-nested`, a nested group in a menu), else a
marker (`sf-tree.sf-is-nested`, once trees exist). A theme's rules stay "this element with these
classes looks like this", which a theme editor can show.
