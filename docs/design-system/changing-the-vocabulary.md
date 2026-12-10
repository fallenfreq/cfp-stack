---
kind: spec
for: [theme, component, maintainers]
---

# Changing the vocabulary

This page covers whether a new class, [element marker](../glossary.md#element-marker) or
[token](../glossary.md#token) belongs, how a new scale's steps are named, and how a
[theme](../glossary.md#theme)'s rules combine on one element.

## Vocabulary governance

The [vocabulary](../glossary.md#vocabulary) must stay small and stable. Growing is the main way it
goes wrong.

**The test:** does the class's meaning hold under any [theme](../glossary.md#theme)?

| Class                  | Belongs? | Why                                                                                        |
| ---------------------- | -------- | ------------------------------------------------------------------------------------------ |
| `sf-variant-danger`    | Yes      | Danger is intent                                                                           |
| `sf-on-hover`          | Yes      | Hover is a state                                                                           |
| `sf-depth-1`           | Yes      | Its [depth](../glossary.md#depth) says which box seems above which                         |
| `sf-variant-subtle`    | No       | Redundant: [loudness](../glossary.md#loudness) already says how much attention it asks for |
| `sl-columns`           | Yes      | Columns are layout                                                                         |
| `sf-fg_primary`        | Yes      | A shared value with a meaning (a [semantic token](../glossary.md#semantic-token))          |
| `sf-loudness-1`        | Yes      | How much attention it asks for is intent, not a look                                       |
| `sf-is-overflow-right` | Yes      | A situation code sets while it's true, not the author's intent                             |
| `sf-is-edge-top`       | Yes      | It touches the screen's edge; the theme decides what that does to its corners              |
| `sf-boundary-top`      | Yes      | Says its top side is set apart, not which CSS property does it                             |
| `sf-divide-y`          | Yes      | Says its children are set apart from each other                                            |
| `sf-variant-alt-1`     | Yes      | "Told apart from a sibling" is intent any theme can show; the theme decides how            |
| `sf-variant-glass`     | No       | Glass is a look, not intent                                                                |
| `sf-variant-card`      | No       | A card is a component, not intent                                                          |
| `sl-sidebar`           | No       | A sidebar names its content, not a layout                                                  |

If understanding a class needs knowing how the theme looks or what the content is, it doesn't
belong.

The classes the spec's pages list are the [vocabulary](../glossary.md#vocabulary) today
(docs/design-system/README.md, "The Guide"); a new [bundle](../glossary.md#bundle) family (such as
`sf-depth-*`), [variant](../glossary.md#variant) or [state class](../glossary.md#state-class) joins
only by passing the same test.

**Second-level test for bundle families:** do an element's role and its look ever need to differ?
`sf-heading-*` exists because they do: a nested h1 may need to look like a second-level heading
(`sf-heading-2`). Body text has no such split: a `<p>` is prose, and how much it stands out is a
job for a class that sets one property (`sf-text-lg` for a lead paragraph), not a
[bundle](../glossary.md#bundle). Add a bundle family only when the two really differ.

A new family of [bundles](../glossary.md#bundle) joins the
[vocabulary](../glossary.md#vocabulary), in this [cascade layer](../glossary.md#cascade-layer), by
passing the second-level test (changing-the-vocabulary.md, "Second-level test for bundle families").

The rule for a new numbered scale: if its direction comes from outside the system (HTML's
heading levels, boxes stacking above the page), number the steps and let that outside order carry
the meaning. If the direction belongs to the idea itself, name the steps: a name says the
direction, and doesn't invite the question "why does 5 mean more than 3?".

**Admission test:** once the [depth](../glossary.md#depth), [loudness](../glossary.md#loudness),
size, [variant](../glossary.md#variant) and [state classes](../glossary.md#state-class) have
applied, is anything left that's specific to this kind of thing?

- **`sf-card` — rejected.** `sf-depth-1 sf-loudness-*` already makes a card. Nothing specific to
  cards is left, so a marker would only be another name for classes authors can write themselves.
  A category of its own earns nothing.
- **`sf-chip` — accepted.** Chips often want corners unlike those the
  [theme](../glossary.md#theme) gives a plain button (a pill when buttons are square, or square
  when buttons are pills): a choice for chips alone, which [depth](../glossary.md#depth),
  [loudness](../glossary.md#loudness) and size can't make. It's the same kind of rule as a `button`
  [element selector](../glossary.md#element-selector) setting `border-radius`: what's left that
  those classes can't say.
- **`sf-menu-item` — accepted.** A menu's rows are buttons, links, group headings, labels holding
  a control, and options; HTML has `<menu>` and `<li>` but no element for the row you press inside
  an item, and a [theme](../glossary.md#theme) can't style "inside a menu". Rows often want
  corners and an edge of their own, as chips do, and a label row needs a
  [base style](../glossary.md#base-style): the rule for the marker alone gives it a button's, so
  its text lines up with the other rows'. How a row sits (it fills its line) is arrangement, the
  menu's component's. A theme that restyles rows does it for each element and for the marker
  alone, or a label row can differ from the rest, as a chip that can't be pressed can from one
  that can.

If a marker has no rules left once the [depth](../glossary.md#depth),
[loudness](../glossary.md#loudness), size, [variant](../glossary.md#variant) and
[state classes](../glossary.md#state-class) cover the general case, it isn't earning its keep:
drop it, and leave the look to those classes. The exception is a component's own marker: those
classes may cover its default look, but a theme still needs a name to style that component by,
so the marker may start with no rules, as that hook.

**Rules combine on one element, where they can.** A [theme](../glossary.md#theme)'s rule favours an
element and the classes and states on that same element over an element picked out by one it's
inside (a descendant or child [combinator](../glossary.md#combinator)). The known exceptions:
`sf-divide-*`, whose rules are for the children it sets apart (corners-lines-shadows.md, "For theme
and component authors", "Divide's rules"); and a [pinned](../glossary.md#pinned) element while
content passes under it, picked out inside its [scroll area](../glossary.md#scroll-area)'s
`sf-is-overflow-*` (scroll-areas.md, "Theme authors"). When a component needs a look for one kind of
thing, it puts that kind on the element itself: an HTML element where one exists
(`menu.sf-is-nested`, a nested group in a menu), else a marker (`sf-tree.sf-is-nested`, once trees
exist). A theme's rules stay "this element with these classes looks like this", which a theme editor
can show.

## When a token belongs

Three rules:

**Used in more than one place.** A [token](../glossary.md#token) earns its place only if its value
is used in more than one place. A token used by one class only is a step in between for nothing:
the class uses the value the token points to instead.

- `--sf-shadow` ✓: every shadow reads it
- `--sf-card-radius` ✗ if only `.sf-card` uses it: use `var(--sf-radius-2)` directly

**Aliases only for theme-level decisions.** A [semantic token](../glossary.md#semantic-token)
that only points at a [scale step](../glossary.md#scale-step) is right only when it stands for a
choice the [theme](../glossary.md#theme) makes: `--sf-primary` pointing at a step of
`--sf-primary-*` is, as the theme decides which step of its scale is the brand.
`--sf-alpha-subtle` pointing at `--sf-alpha-3` isn't: "subtle" is an opinion about styling, not a
choice the theme makes. Use the scale step itself.

**Compose before naming.** If a value can be built where it's used from
[tokens](../glossary.md#token) that exist
(`var(--sf-stroke-1) solid rgb(var(--sf-border_color) / var(--sf-border_alpha))`), build it
there: a new token for the whole value earns its place only when a
[theme](../glossary.md#theme) would plausibly change the whole value as one, not just its parts.
