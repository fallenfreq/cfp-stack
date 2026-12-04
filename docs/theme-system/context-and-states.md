---
kind: spec
for: [theme, component, content, maintainers]
---

# Context and states

**`sf-on-*` or `sf-is-*`** is chosen by what the class is about, not by who sets it:

|          | `sf-on-*` (States)                                                                                                                                                                          | `sf-is-*` (Context)                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| About    | how a person can use the element, or is using it                                                                                                                                            | the element's own situation                                 |
| Examples | hovered, focused, pressed, disabled, picked, current, being dragged                                                                                                                         | at an edge, floating, loading, in error, out of action here |
| Set by   | the browser, where it has the state (`:hover`, `:focus-visible`, `:active`, `:disabled`): the class is worn always and the browser says when; otherwise code or the author, while it's true | code while it's true, or the author where it's a plain fact |
| Layer    | `sf-state`, above `sf-context`: what a person does shows over a fact                                                                                                                        | `sf-context`                                                |

Who sets a class can change (an author writes `sf-is-nested`, code adds `sf-on-selected`);
what it's about doesn't, and the layers follow it. So a fact that must stay visible while a
person acts can't rely on its rule winning: the line's parts carry an error's colour and dashes
through a targeted line, whichever rule wins (root-theme/parts.md, "Line parts").

`sf-on-disabled` and `sf-is-disabled` show the difference. `sf-on-disabled` is for a control the
browser has disabled (`:disabled`). `sf-is-disabled` is for something out of action here, whatever
can still be done with it. A disabled element keeps its loudness and variant; the theme shows over
them that it's out of action.

## Context — `sf-context`

The element's own situation, as classes: where it sits, or what state it's in. Code adds
them while they're true (measuring the page, or from the app's own state: loading, an
error), or the author writes them where they're a plain fact. Not how a person can use it or
is using it, which is a state (`sf-on-*`, below).

<!-- begin class list: sf-is-edge-top sf-is-edge-right sf-is-edge-bottom sf-is-edge-left sf-is-overflow-top sf-is-overflow-right sf-is-overflow-bottom sf-is-overflow-left sf-is-overlay sf-is-loading sf-is-sticky sf-is-error sf-is-warning sf-is-disabled sf-is-contained sf-is-nested sf-flush -->

```text
sf-is-edge-top          It touches the top edge of the screen
                        e.g. a sheet sliding down from the top
sf-is-edge-right        It touches the right edge of the screen
                        e.g. a band running to the screen's sides
sf-is-edge-bottom       It touches the bottom edge of the screen
                        e.g. a sheet rising from the bottom on a phone
sf-is-edge-left         It touches the left edge of the screen
sf-is-overflow-top      More of its content is hidden past its top edge, to scroll to
sf-is-overflow-right    More of its content is hidden past its right edge, to scroll to
sf-is-overflow-bottom   More of its content is hidden past its bottom edge, to scroll to
sf-is-overflow-left     More of its content is hidden past its left edge, to scroll to
sf-is-overlay           It floats over other content
                        e.g. a floating toolbar, a toast, a mark placed on a box with sl-over
sf-is-loading           It's waiting for something to finish
                        e.g. a button whose action is running
sf-is-sticky            It's pinned to its scroll area's edge right now, with content passing under
                        it
                        e.g. the editor's top bar
sf-is-error             Something in it is wrong and needs fixing
                        e.g. a field with an invalid entry, a block with a problem
sf-is-warning           Something in it needs a look but isn't wrong
                        e.g. a weak password, a block the editor suggests changing
sf-is-disabled          Out of action here: present, but not doing its usual job in this place
                        e.g. a session this program didn't open, a setting that doesn't apply right
                        now
sf-is-contained         It sits inside a box that already sets it apart
                        e.g. a button in a card, a row in a menu
sf-is-nested            A group inside another group of the same kind, worn at every level
                        e.g. a submenu, a tree's level, a reply thread
sf-flush                Its content reaches its box's edges, with no room kept inside
                        e.g. a card whose picture runs to its edges
```

<!-- end class list -->

A busy button (`sf-is-loading`) stays enabled, with `aria-disabled`, so it keeps focus. `sl-pin-*`
makes an element sticky; `sf-is-sticky` says it's stuck right now. A field in error wears
`aria-invalid` with `sf-is-error`.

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

Multiple `sf-is-*` classes may be present simultaneously and can be compounded in rules
— a rule requiring both `sf-is-overflow-left` and `sf-is-overflow-right` handles the
both-edges case at higher specificity than either alone.

## States — `sf-state`

How a person can use the element, or is using it (the table above has how these differ from
`sf-is-*`).
A bare rule applies everywhere the class appears; a compound
selector overrides it at higher specificity. Write one bare fallback, then only the
combinations that need a different treatment — the full depth × variant matrix does
not need to be specified explicitly.

<!-- begin class list: sf-on-hover sf-on-focus sf-on-active sf-on-disabled sf-on-selected sf-on-targeted sf-on-current sf-on-ancestor sf-on-dragging -->

```text
sf-on-hover      The pointer is over it
sf-on-focus      It has focus and the person needs to see where, usually from the keyboard
sf-on-active     It's being pressed
sf-on-disabled   The browser has disabled it
                 e.g. a button with the disabled attribute
sf-on-selected   Chosen as a setting's value: the picked option of a set; not things gathered to act
                 on (that's targeted)
                 e.g. a colour swatch, a font size, the open tab
sf-on-targeted   Picked out as a whole for the next action to apply to; not a cursor or highlighted
                 words inside it
                 e.g. ticked rows, chosen files, the editor's selected blocks
sf-on-current    The one that's on right now
                 e.g. a pressed toggle, a switch turned on, the page you're on in a menu, the
                 highlighted option Enter would pick
sf-on-ancestor   On the way to the current one, but not it
                 e.g. a menu item's parent, an earlier breadcrumb
sf-on-dragging   It's being dragged
```

<!-- end class list -->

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
