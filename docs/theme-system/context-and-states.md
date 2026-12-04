---
kind: spec
for: [theme, component, content, maintainers]
---

# Context and states

## Context — `sf-context`

The element's own situation, as classes: where it sits, or what state it's in. Code adds
them while they're true (measuring the page, or from the app's own state: loading, an
error), or the author writes them where they're a plain fact. Not what a person is doing
with it, which is a state (`sf-on-*`, below).

```text
sf-is-edge-top         element is flush with the top viewport edge
sf-is-edge-right       element is flush with the right viewport edge
sf-is-edge-bottom      element is flush with the bottom viewport edge
sf-is-edge-left        element is flush with the left viewport edge
sf-is-overflow-top     content is clipped at the top
sf-is-overflow-right   content is clipped at the right
sf-is-overflow-bottom  content is clipped at the bottom
sf-is-overflow-left    content is clipped at the left
sf-is-overlay          element is physically positioned over other content; worn by
                       a placed box (sl-over) too
sf-is-loading          element is in a loading / pending state; a busy button stays
                       enabled (aria-disabled) so it keeps focus
sf-is-sticky           a sticky element is currently in its pinned position
                       (sl-pin-* makes it sticky; this is the stuck state)
sf-is-error            element or field is in a validation / error state
sf-is-warning          element or field needs a look but is not in error
sf-is-disabled         looks disabled because the author says so, and stays
                       interactive (a control the browser disables wears sf-on-disabled)
sf-is-contained        element sits inside a container that already provides
                       visual boundary
sf-is-nested           group sits inside another group of the same kind (a nav
                       group, a tree level, a reply thread) — worn at every level
sf-flush               container holds content edge-to-edge (opt-out of
                       chrome-class padding default)
```

`sf-is-contained` is author-declared (like `sf-is-edge-*`) — the DOM structure is
static, no JS detection needed. The class only _declares_ the condition; the theme
decides how to express it. The default expression is to drop the element's own
chrome (its surface and border) since the parent already delineates, never a fill or a
tint's border (root-theme/parts.md, "Fill parts"), but a theme is free to soften it differently — reduced padding,
muted colour, no change at all.
Element-agnostic: applies equally to a `<button>` inside a card, a nested
card-shaped `<div>`, or anything else that would otherwise draw its own container.

**Chrome padding**: every `sf-depth-*` pads itself by `--sf-padding`, which its size sets
(`sf-size-*`). Depths 1 to 3 default it to a card's; depth 0, the page's surface, has no default,
as a page isn't padded unless a size asks, and an inset on it is a plain inset, the page's margin
at its sides, its size padding only its top and bottom (owner, 2026-11-28).

`sf-flush` opts out of the chrome-class padding default — wear alongside `sf-depth-*`
when the child touches the container's inner edge (image cards, toolbar slots).
**Follow-up:** move padding to an `sl-pad-*` layout family
so `sf-flush` isn't needed — an image card becomes bare `sf-depth-1`, a padded card
becomes `sf-depth-1 sl-pad-md`.

`sf-is-nested` is also author-declared, and it repeats: each nested level wears it, with
no level numbers. So its look must add up by itself — an indent inside an indent, a
see-through tint over a tint, a guide line per level — never a depth step, which is a
short, fixed ladder of surfaces. How deep a component nests is the component's call.

Every `sf-is-*` class declares _intent_, never appearance. `sf-is-overlay` means
"this element is floating over content" — not "this element is pill-shaped." The
theme reads the intent and picks the expression: a compound like `button.sf-is-overlay`
setting a pill radius is the theme's opinion that floating action buttons read as
chip-shaped tokens. Component authors declare intent (`sf-is-overlay`); shape,
colour, elevation are the theme's calls.

**`sf-on-*` or `sf-is-*`** is chosen by what the class is about, not by who sets it:

|          | `sf-on-*` (States)                                                                                                                                                                          | `sf-is-*` (Context)                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| About    | what a person is doing with the element                                                                                                                                                     | the element's own situation                                 |
| Examples | hovered, focused, pressed, picked, current, being dragged                                                                                                                                   | at an edge, floating, loading, in error, needs a look       |
| Set by   | the browser, where it has the state (`:hover`, `:focus-visible`, `:active`, `:disabled`): the class is worn always and the browser says when; otherwise code or the author, while it's true | code while it's true, or the author where it's a plain fact |
| Layer    | `sf-state`, above `sf-context`: what a person does shows over a fact                                                                                                                        | `sf-context`                                                |

Who sets a class can change (an author writes `sf-is-nested`, code adds `sf-on-selected`);
what it's about doesn't, and the layers follow it. So a fact that must stay visible while a
person acts can't rely on its rule winning: the line's parts carry an error's colour and dashes
through a targeted line, whichever rule wins (root-theme/parts.md, "Line parts").

`sf-on-disabled` and `sf-is-disabled` show the difference. The first is a control the
browser has disabled (`:disabled`): it can't be used. The second only looks disabled because
the author says so, and can still be used.

Multiple `sf-is-*` classes may be present simultaneously and can be compounded in rules
— a rule requiring both `sf-is-overflow-left` and `sf-is-overflow-right` handles the
both-edges case at higher specificity than either alone.

## States — `sf-state`

What a person is doing with the element (Context has how these differ from `sf-is-*`).
A bare rule applies everywhere the class appears; a compound
selector overrides it at higher specificity. Write one bare fallback, then only the
combinations that need a different treatment — the full depth × variant matrix does
not need to be specified explicitly.

```text
sf-on-hover      hovered (:hover)
sf-on-focus      keyboard focus (:focus-visible)
sf-on-active     pressed (:active)
sf-on-disabled   a control the browser has disabled (:disabled)
sf-on-selected   picked: the chosen option of a set, which sets a value — a colour
                 swatch, a font size, a tab (code-set)
sf-on-targeted   picked out as a whole to be acted on: the next action applies to it —
                 ticked rows, files, shapes, the editor's selected blocks; not a cursor
                 or highlighted text inside it (code-set)
sf-on-current    the one on now, which Enter would use — the mark applied, the page
                 in a nav, the node path's last crumb (code-set)
sf-on-ancestor   on the path to sf-on-current but not it — a nav parent, an earlier
                 crumb (code-set)
sf-on-dragging   being dragged (code-set)
```

`sf-on-selected` or `sf-on-targeted`: is this choosing a setting, or gathering things to act
on? Both can be one or several. Picked draws a tint and targeted the line (root-theme/parts.md, "Line parts"), so an
element can be both.

```css
@layer sf-state {
	/* bare rule — fallback for all contexts */
	.sf-on-hover:hover {
		background: rgb(var(--sf-fg_primary) / 0.05);
	}

	/* compound — overrides only where featured needs different treatment */
	.sf-variant-featured.sf-on-hover:hover {
		background: rgb(var(--sf-primary) / 0.05);
	}
}
```
