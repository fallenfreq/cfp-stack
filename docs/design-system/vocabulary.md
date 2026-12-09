---
kind: spec
for: [theme, component, content, maintainers]
---

# Vocabulary

What joins the [vocabulary](../glossary.md#vocabulary), and how its class names are made.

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

A theme can style HTML's elements too, and is meant to: where an element already says both what it
is and what to style (`<button>`, `<table>`, `<input>`), the theme's rule names the element
itself, with an [element selector](../glossary.md#element-selector). An element and classes make a
[compound selector](../glossary.md#compound-selector) just as classes do together:
`button.sf-variant-danger` is a button whose intent is danger, in the same way as
`.sf-depth-1.sf-variant-featured`. A rule with only an element selector goes in the `sf-element`
[cascade layer](../glossary.md#cascade-layer), below `sf-bundle`, so any class on the element wins
over it (cascade-layers.md). A rule that names classes too goes in the layer of its highest class,
as any rule does.

The classes the spec's pages list are the [vocabulary](../glossary.md#vocabulary) today (docs/design-system/README.md, "The
pages"); a new [bundle](../glossary.md#bundle) family (such as `sf-depth-*`),
[variant](../glossary.md#variant) or [state class](../glossary.md#state-class) joins only by
passing the same test.

**Second-level test for bundle families:** do an element's role and its look ever need to differ?
`sf-heading-*` exists because they do: a nested h1 may need to look like a second-level heading
(`sf-heading-2`). Body text has no such split: a `<p>` is prose, and how much it stands out is a
job for a class that sets one property (`sf-text-lg` for a lead paragraph), not a
[bundle](../glossary.md#bundle). Add a bundle family only when the two really differ.

The rule for a new numbered scale: if its direction comes from outside the system (HTML's
heading levels, boxes stacking above the page), number the steps and let that outside order carry
the meaning. If the direction belongs to the idea itself, name the steps: a name says the
direction, and doesn't invite the question "why does 5 mean more than 3?".
