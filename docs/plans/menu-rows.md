# Plan: menu rows

`SfMenu` spaces a menu's rows, but each place that writes a row picks its own classes, so the
rows drift apart: the "⋯" warning row is thinner than the others, the Dark mode switch isn't a
row at all, and the toolbar's picker menus don't use `SfMenu`, so their rows touch. Agreed with
the owner on 2026-11-29: one component for a row, used by every menu; a marker, `sf-menu-item`,
saying what a row is, on whatever element it's made of; Dark mode as a setting under a divider,
its row a label holding the switch. Deleted when done, as every plan is.

## What an author sees

Measured in Chrome (root theme, dark):

| Where                                                                           | Today                                                  | After                                                                                                   |
| ------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| "⋯": the warnings row                                                           | 34px (`sf-single-line`), icon 4px from the words       | 44px like every row, icon 8px from the words (as the nav)                                               |
| "⋯": every row's words                                                          | 80% strength (`sf-loudness-1`)                         | full strength, as the nav's and the pickers' rows                                                       |
| "⋯": Dark mode                                                                  | switch first, no padding, 26px, words 9px off the line | last, under a divider: words first, switch at the row's end, 44px, words on the line, the row lights up |
| "⋯": Settings                                                                   | last                                                   | above the divider                                                                                       |
| The picker's five menus: Insert, Change type, Wrap in, Wrap selection, Language | rows touch; at least 160px wide                        | 4px apart; as wide as the names (as every menu since 2026-11-22)                                        |
| The current row (a picker's type or language, the path's crumb)                 | lit only                                               | lit, and screen readers hear "current" (`SfButton`'s `current` sets `aria-current`)                     |
| Toolbar panels                                                                  | 240px / 400px high, scrolling with no sign of more     | the same limits for now (Progress), with a fade where there's more                                      |
| Any popover taller than the screen                                              | a plain scrollbar (toolbar panels hide even that)      | a fade where there's more                                                                               |
| Admin lists' "⋯"                                                                | small words, one-line rows                             | small words, rows the menu's height (to measure)                                                        |
| Pressed look (`sf-on-active`)                                                   | the nav's rows only                                    | every row but a disabled one                                                                            |
| The site nav's menus                                                            | a long name in a narrow menu drops under its icon      | its words wrap beside the icon; names that fit unchanged                                                |

Rows' words may wrap (a phone menu, a long block name), so no row wears `sf-single-line`.

## The marker: `sf-menu-item`

A row in a menu: a command, a link, a group's heading, or a setting (a label holding its
control). HTML has `<menu>` and `<li>`, but no element for the row you press inside an item, and
a theme can't style by what something sits in (sf-system.md, "Element markers — sf-element":
rules combine on one element, never "inside X"), so the row says what it is with a marker, as a chip does.

- With `sf` on a `<button>`, `<a>` or `<summary>`: the element's look is the floor and a theme
  refines it (`button.sf-menu-item`), as `button.sf-chip` does ("Markers stack additively over
  the underlying element"). The root theme adds nothing there: rows look as they do today.
- On its own on a `<label>`, which has no baseline: the marker's rules are the floor, as
  `span.sf-tag`'s are. The root theme gives it the button's: radius, `--sf-padding` (xs) and
  padding, the faint border (`sf-is-contained` clears it), the pointer. Size classes set only
  the padding, so a row follows them as a button does. No other label is touched: only one
  wearing the marker.
- Admission (sf-system.md, "Admission test"): rows often want corners and an edge of their own,
  which the axes can't express, as chips do; and a label row needs a floor. Not "full width":
  how a row sits is arrangement, which a marker never carries; `SfMenuItem` owns it.
- A theme that restyles rows writes it for each element and for the bare marker, or the label
  row can differ; chips have the same split (static or pressed). The spec entry says so.
- Its `cascade_order` (the class's column, set in `seed.ts`) is `MODIFIER_ORDER`, as
  `sf-chip`'s: a theme's `button.sf-menu-item` ties with its `button.sf` and wins on purpose (a
  marker refines its element), not by the alphabetical fallback (`generateCss.ts:395`).
- Files: the class (`seed.ts`, beside `sf-chip`), its floor rules, display in the reset
  (`css/reset.ts`: what makes a box a box is structural, as for the compact units), the spec
  entry under element markers with its reason. Seed version bumped; local reseed, live after the
  push with the owner's go-ahead.
- Measured with the same rules on `label.sf` (the selector is all that changes): the Dark mode
  row is 44px, its words on Settings' line; a label with the rule kept 4/8/12/24px under
  2xs/none/sm/lg. Measured again on the marker before the theme is written.

## The parts

**`SfMenuItem`** (new, `client/src/components/ui/SfMenuItem.vue`): one row of a menu. Its root is
the row itself, so classes, listeners and attributes given to it land on the row. The `<li>` stays
in the menu's markup, where per-row show/hide classes and `v-for` keys already sit.

| Row       | Written as                  | Renders                                                                                |
| --------- | --------------------------- | -------------------------------------------------------------------------------------- |
| A command | `<SfMenuItem @click>`       | `SfButton` (focus, pressed, current, variant, disabled kept; no busy, as no row waits) |
| A link    | `<SfMenuItem :to>`          | `RouterLink`, `sf-on-current` when it's the page                                       |
| A setting | `<SfMenuItem as="label">`   | a `<label>`; its control goes in `#end`, so pressing anywhere on the row works it      |
| A group   | `<SfMenuItem as="summary">` | a `<summary>` in the group's `<details>`                                               |

- Every row: `sf-menu-item sf-gap-xs sf-is-contained sf-on-hover sf-on-active`, plus
  `sf` on a link or group heading (a label has no baseline, so no `sf`). `SfButton` gives a
  command row its own `sf` and `sf-on-hover`, and drops hover when disabled; a disabled row
  doesn't wear `sf-on-active` either. No size class: every row takes the theme's control padding
  (8px), as the nav's rows do today. A menu's own size doesn't reach its rows (measured: a
  button, link, heading or padded label keeps 8px in an `sf-size-lg` box), so a menu that needs
  other rows gets a size setting on `SfMenuItem` then, not now.
- `pressed` defaults to `undefined`, as `SfButton`'s does: Vue makes a boolean left out
  `false`, and `SfButton` writes `aria-pressed` for any boolean, so every command row would be
  read as a toggle (`eslint.config.js:59-61` warns of this). A check: a row that isn't a toggle
  has no pressed state.
- The arrangement sits on a box inside the row that `SfMenuItem` owns: `a.sf`'s
  `display: inline-block` (`sf-element` layer) beats any display the component's `ui` layer
  gives the row itself, and the reset's is weaker still.
- Its own style: fills its row; one line of pieces (icon, words, `end` at the far end) at the
  start, the gap `sf-gap-xs`'s; only the words wrap, beside the icon. Not `sl-cluster`, which
  wraps whole pieces: in a 150px menu a long name dropped under its icon (94px tall, against
  70px). The arrangement is the component's (sf-system.md: wrapping is the layout's or the
  component's). The fill-the-row part moves out of `SfMenu`'s `.menu-list > li > *` rule.
- Slots: the default (icon and words), `end` (at the row's far end: a switch, a group's chevron).
- Props: one of four kinds, typed as a union, so a mixture (a link that's pressed, a label with
  a variant) is a type error: a command (`variant`, `current`, `pressed`, `disabled`, picked from
  `SfButton`'s props type, which `SfButton.vue` now exports as `ButtonProps`), a link (`to`), a
  setting (`as: 'label'`), a group heading (`as: 'summary'`). Tried: vue-tsc refused a row with
  `to` and `pressed` and passed the others; Vue's compiler turns the union into plain runtime
  props; settings passed on without defaults type-check.
- Lint (`client/eslint.config.js`, `vue/no-restricted-syntax`), for what types can't say: a
  row's parent is an `<li>` or a `<details>` (looking past `<template>` wrappers), or the row is
  a root of a component's template (`SiteNavMenuLink`, whose `v-if`/`v-else` give it two). A folder's list of this rule replaces an earlier one (the file's own
  note), so the selector joins the shared lists every block is built from, and it's tried on
  the real files. Limit: lint can't see across files, so where `SiteNavMenuLink` is used isn't
  checked (both uses are in an `<li>` today).

**`SfMenu`**: its comment names `SfMenuItem` and the divider; the row rule goes; the closed-group
rule stays. A divider is `<li aria-hidden="true"><hr class="sf" /></li>`: the system's divider,
with the menu's gap either side, hidden from screen readers (the rows' words say what they are), so
a menu's items still count as its rows.

**Scrolling panels** (agreed 2026-11-29): the popover owns scrolling, so every popover shows a fade
where content is hidden, as the spec asks of a scroll area (sf-system.md, "Scroll areas and pinned elements":
`sl-scroll-y` with `useScrollOverflow`'s `sf-is-overflow-*`). Today the picker (240px) and the
block settings panel (400px) scroll by their own CSS with the scrollbar hidden: nothing shows
there's more ("Wrap in": 9 rows, 396px, in 240px).

- `SfPopover` holds its content in a scroll box inside it (`sl-scroll-y`, the overflow state):
  the theme's fade is a mask, which on the popover itself fades its edge and lets the page show
  through (seen in Chrome; inside, the edge and shadow stay). How the box is held to the limit:
  in `SfPopover`'s own CSS the open box is a column that clips (the browser's own popover style
  scrolls it, so the inner box would never overflow), and the scroll box can shrink in it
  (`min-block-size: 0`). `useScrollOverflow` also watches the content's size, so the fade
  follows rows added or changed while the box is at its limit.
- The block settings panel's full-screen style editor opens as a modal `<dialog>` left in place
  (`StyleAttrEditor.vue`): a mask clips fixed-position content inside it (seen in Chrome: the
  full-screen box was cut to the panel and faded), while a modal dialog is drawn in the top
  layer. Tried in Chrome: the panel stays open, and a press and typing inside the dialog work.
  New: while it's open the rest of the page can't be reached, as a modal should be.
- The placement for browsers without anchor positioning keeps the scroll box's place, not the
  popover's (`useAnchorFallback.ts:117, 132`), which no longer scrolls.
- One limit: a popover is as tall as its content, up to the screen. The panels' own 240px and
  400px go (from the toolbar's first version, no reason recorded), with their overflow and
  hidden-scrollbar CSS (`ToolbarNodePicker.vue`, `ToolbarAttributeEditor.vue`,
  `ToolbarPanelItem.vue`).
- `maxHeight` (new, on `SfPopover`, passed on by `ToolbarPanelItem`): a lower limit a panel may
  ask for; the screen still wins where it's shorter. No panel uses it yet. The placement for
  browsers without anchor positioning sets its own height limit (`useAnchorFallback.ts:123`) and
  takes the smaller of the two as well.
- The width rule moves one box in: a menu straight in a popover's scroll area doesn't measure,
  exactly `[popover] > .sl-scroll-y > menu` (not `> * >`, which would catch a menu in a box with
  its own width). Measured: wrapped in the box, "⋯"'s menu went 0 wide; with the rule moved,
  121px as today. Updated with it: `generateCss.ts` (609 and its comments at 518, 594-603) and
  sf-system.md "A popover is laid out on its own", which now says a popover holds its content in
  a scroll area.

## Where it's used

- `EditorTopBar.vue`: the "⋯" rows become `SfMenuItem`, without `sf-single-line`, loudness or
  size; order: warnings, Code view, Settings, divider, Dark mode
  (`<SfMenuItem as="label">Dark mode<template #end><DarkModeSwitch /></template></SfMenuItem>`).
- `DarkModeSwitch.vue`: its words slot goes (the menu was its only user; the row labels it now).
- `SfSwitch.vue`: its own label mode goes (its words slot, the `<label>`/`<span>` wrapper with
  its gap); it's the switch button alone, named by `aria-label` or a label around it. One way to
  label a switch: `<label>Words <SfSwitch /></label>`, which in a menu is the row. The preview's
  "with label text" example goes (`client/preview/stories.ts`).
- `SiteNavMenuLink.vue`: renders `SfMenuItem` (a link, or a command for an action).
- `SiteNav.vue`: the group's heading is `SfMenuItem as="summary"`, its chevron in `#end`; the
  chevron's `margin-inline-start: auto` rule goes, and so do the heading's own rules: hiding the
  browser's marker moves into `SfMenuItem`'s style for a group heading (any menu with a group
  needs it), and its pointer is the marker's. `SiteNav` keeps the chevron's turn and the gap
  under an open group's heading.
- `SfButton.vue`: exports its props type (`ButtonProps`); `current` also sets
  `aria-current="true"`, which the path's crumbs get too (`NodePath.vue`).
- `ToolbarNodePicker.vue` (Insert, Change type, Wrap in, Wrap selection, Language): `SfMenu` of
  `SfMenuItem`; "No compatible
  types" shows instead of the menu; the `.picker-item` rules, the 160px minimum and its own
  scroll go (the popover scrolls, above). Rows pick on `@click`, with `@mousedown.prevent` so
  the editor keeps focus (as the settings panel's add buttons do). New: Enter and Space pick a
  row; today only a mouse press does.
- `AdminPagesView.vue`, `AdminCollectionsView.vue`: rows become `SfMenuItem`; their small words go
  once on the menu (`AdminListItem.vue`), which every row inherits (measured: 14px). They lose
  `sf-size-xs`/`size="xs"` and `sf-single-line`, so their padding is the rows' 8px.

## Checks

- "⋯" at 390px: every row the same height, and every row's contents start at the same place
  (its first piece: the warnings' icon, or the words), so Dark mode's words sit level with Code
  view's and Settings' (extends "the items in '⋯' stand apart").
- "Change type": its rows stand apart.
- A short window: "Wrap in" scrolls, fades at its bottom, its last row reachable; "⋯" isn't 0 wide
  (the existing check).
- A picker row picked by keyboard (Enter) does what a press does, and the editor keeps focus on
  a press.
- The full-screen style editor in a settings panel that scrolls covers the screen, and the panel
  stays open.
- The picker checks find rows by their role and words, not `.picker-item`, and the current one by
  `aria-current` (`editor.spec.ts`).
- `pnpm typecheck --all`, `pnpm test`, `pnpm test:ui`.

## To check while building

- The Dark mode row lit on hover with the switch's own hover inside it: does it read as one row?
- The admin menus' row height after `sf-single-line` goes.

## Limits

- In the secret pink mode the Dark mode switch is disabled, but its row still lights up and
  presses (a label can't be disabled). Pressing does nothing and the switch shows dimmed;
  saying "disabled" on the row too could drift from the switch.

- A popover's limit is the screen less its trigger, not the room on the side it opens to. With
  the trigger mid-screen and a panel taller than the room either side, the panel runs off the
  screen's edge with no fade, and scrolling the page brings it into view (`SfPopover.vue`,
  "where it fits nowhere"); under the stuck toolbar it can't be reached. The toolbar's picker and
  settings panel keep their 240px and 400px for now (`maxHeight`, Progress); the fix (fill the
  room on the side with more space) is for the owner.

- In the panel the style editor sits in an open `<dialog>`, so a screen reader entering it hears
  "Style, dialog"; making it a plain box there would mean moving it between two elements.

## Progress

- 2026-11-29: plan reviewed twice (fresh agents), every finding settled. Owner asked for the
  build, an implementation review and a commit overnight (no push, no live reseed).
- Built (05:20-06:00): everything above is in the tree; typecheck passes; seed 2.114.0 reseeded
  locally. Measured in Chrome: "⋯" rows all 44px, contents from one line, Dark mode's words level
  with Settings'; only Code view is a toggle to screen readers; the pickers' rows 4px apart;
  `maxHeight` 240px gave "Wrap in" a fade top/bottom as it scrolls, last row reachable; the
  full-screen style editor covers the screen in a scrolling panel, Esc leaves it with the panel
  open; the nav's narrow menu, its group heading's chevron at the end, no browser marker.
- Found while building, done differently from the plan (for the owner):
    - **Panel limits kept for now.** The Insert menu (18 rows, 876px) opened mid-screen on a
      laptop ran ~300px off the bottom, out of reach under the stuck toolbar: the popover's limit
      is the screen less the trigger, not the room on its side (the Limits entry below, worse
      than written: it's daily use, not a phone corner). So the picker passes `maxHeight="240px"`
      and the settings panel `"400px"`, as today, with the new fade. The real fix is a placement
      question (fill the room on the side with more space, e.g. CSS `position-try-order:
most-block-size` with `max-block-size: 100%`, and the same in `useAnchorFallback`): for
      the owner.
    - `--sf-gap` and `--sf-padding` aren't inherited (registered so), so the row's gap class sits
      on its inner row box, and the popover's scroll area takes the box's padding with
      `--sf-padding: inherit`.
    - The style editor's dialog: a close event from switching modes arrives late, so it's let go
      when the dialog is open again; Esc keeps the old keydown handling (cancelled, so the panel
      stays), as a script-opened modal grouped Esc with the panel's.
    - The picker's icons are `aria-hidden` (decorative; screen readers read ligature names like
      "view_agenda"), so its rows are named by their words.
    - The long-running dev server's watch build stopped picking up changes at 05:34; builds were
      run by hand (`npx vite build --mode development` in `client/`).
- Checks: the picker checks go by role and words; new: "⋯" rows line up, only a toggle is
  heard as one, a picker's rows stand apart and pick by press or Enter, a picker past its limit
  fades and its last row is reached, the style editor's full screen is a modal covering the
  screen. Five older checks updated (rows by role; the phone menu's heading is its `<summary>`;
  the tall panel's scroll is its scroll area). `pnpm typecheck --all` and `pnpm test` pass;
  `pnpm test:ui`: all pass but the dark contrast check, which fails as before this work (a
  field's error line on a menu 2.59:1, parked in sf-system-todo.md).
- Implementation review (fresh agent), each checked:
    - Fixed: toolbar toggles (Bold, headings, Toggle selection) passed their state as `current`,
      so they'd be heard as "current": they pass `pressed` (`toolbarItemFactory.ts`), a toggle;
      the dialog is named ("Style"); `SfMenuItem`'s style is scoped (`.menu-item` is also the
      slash menu's class); the popover always writes its limit, so a nested one doesn't inherit
      it; comments in seed.ts, EditorTopBar.vue, generateCss.ts; the fade check reads the drawn
      fade, not classes.
    - Kept: the two limits stay in the two panels (the review would move one into
      `ToolbarPanelItem`): they're today's values, kept only until the owner settles placement.
      The full-screen check proves the modal, not a scrolling panel (making the panel scroll in
      a check proved fragile: only class, id and style are kept, and a short window hides the
      toolbar under the top bar). The closed-menu check (`editor.spec.ts`, "typing doesn't fill")
      keeps its classes: what it counts is never shown, so roles can't find it.
- Left: the owner's go-ahead on the commit's push and live reseed, and the placement question.

## Parked

- `SfButton` doesn't wear `sf-on-active`, so buttons outside menus have no pressed look.
- A third Dark mode choice, "follow my device".
