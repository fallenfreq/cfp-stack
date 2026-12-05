---
kind: spec
for: [theme, component, content, maintainers]
---

# Vocabulary

What joins the vocabulary, and how its names are made.

## Vocabulary governance

The vocabulary must remain small and stable. Growth is the primary failure mode.

**The test:** does the meaning survive theme changes?

| Class                  | Belongs? | Why                                                                    |
| ---------------------- | -------- | ---------------------------------------------------------------------- |
| `sf-variant-danger`    | Yes      | Danger is intent                                                       |
| `sf-on-hover`          | Yes      | Hover is a state                                                       |
| `sf-depth-1`           | Yes      | Visual layer position coordinates perceived hierarchy                  |
| `sf-variant-subtle`    | No       | Redundant — loudness covers attention weight                           |
| `sl-columns`           | Yes      | Columns is structure                                                   |
| `sf-fg_primary`        | Yes      | Shared semantic value                                                  |
| `sf-loudness-1`        | Yes      | Attention hierarchy is intent, not a visual treatment                  |
| `sf-is-overflow-right` | Yes      | Runtime condition set by JS, not authored intent                       |
| `sf-is-edge-top`       | Yes      | Viewport-flush context — theme decides corner treatment                |
| `sf-boundary-top`      | Yes      | Boundary signals edge-treatment intent, not a CSS property             |
| `sf-divide-y`          | Yes      | Divide signals separation between children                             |
| `sf-variant-alt-1`     | Yes      | "Look distinct from the default" is portable intent; theme decides how |
| `sf-variant-glass`     | No       | Glass is a visual treatment, not intent                                |
| `sf-variant-card`      | No       | Card is an implementation concept                                      |
| `sl-sidebar`           | No       | Sidebar names content, not structure                                   |

If understanding the class requires knowing what the theme looks like or what the
content is, it does not belong.

A further constraint: HTML element selectors are a valid and intended theming surface.
Where the element type already encodes both semantic role and styling surface —
`<button>`, `<table>`, `<input>` — the theme targets the element directly. Element
types AND-chain with sf classes exactly as classes AND-chain with each other —
`button.sf-variant-danger` is a button carrying danger intent, the same pattern as
`.sf-depth-1.sf-variant-featured`. Bare element rules go in `sf-element`, the layer
below `sf-bundle`, so classes stacked on an element win (cascade-layers.md). With
classes present, the layer follows the highest-kind class as normal.

The sf vocabulary fills the gap where element type alone is insufficient:
`sf-heading-*` exists because h1–h6 encode document outline position, not visual
prominence, and the two can diverge. `sf-variant-danger` exists because a `<button>`
alone does not encode destructive intent.

The classes the spec's pages list are the current vocabulary
(docs/theme-system/README.md, "The pages"); new bundle families, variants, and states join
through the same admission test.

**Second-level test for bundle families:** does the semantic role and the visual
treatment ever need to diverge? `sf-heading-*` exists because they do — a nested h1
may need heading-2 treatment. Body text has no such split; a `<p>` is prose, and its
visual weight is a utility question (`sf-text-lg` for a lead paragraph), not a bundle.
Add a bundle family only when the divergence is real.

Slot labels come in three kinds. **Named** (`xs/sm/md/lg`, `tight/normal/wide`) encode
intrinsic magnitudes — themes scale values; ordering is locked by the name's physical
meaning. **Numbered, semantically positioned** (`depth-0..3`, `heading-1..3`, `loudness-1..3`)
encode an external concept (z-stack position, document hierarchy, attention hierarchy);
the ordering is meaningful by what it maps to. **Numbered, arbitrary** (`font-1..3`) are
pure slot positions — the theme decides values; adjacent slots imply no ordering.

The rule for new numbered scales: if the direction comes from outside the system (HTML
convention, z-stack intuition), number it and let the external ordering carry the
meaning. If the direction is native to the concept, name it — a name makes the direction
explicit and doesn't invite the "why does 5 mean more than 3" question. Loudness stays
numbered; the cost of renaming stored content outweighs the nomenclature purity.

## Naming convention

A class's kind is told by where the spec's pages list it, not by the shape of its name:
`sf-bg-fg_primary` is a utility, though it has an underscore.

| Kind     | Examples                                        | Meaning                                                     |
| -------- | ----------------------------------------------- | ----------------------------------------------------------- |
| Element  | `sf`, `sf-chip`                                 | Marks an element, or a UI category HTML has no element for  |
| Bundle   | `sf-depth-1`, `sf-heading-2`                    | Multi-property bundle                                       |
| Bundle   | `sf-boundary`, `sf-boundary-top`, `sf-divide-y` | Separation intent on own sides or between children          |
| Variant  | `sf-variant-featured`                           | Bundle modifier expressing intent                           |
| State    | `sf-on-hover`                                   | Interaction modifier                                        |
| Context  | `sf-is-overflow-right`, `sf-flush`              | JS-detected or author-declared condition                    |
| Semantic | `sf-fg_primary`                                 | One property, mirrors a composite token name                |
| Utility  | `sf-text-xl`, `sf-bg-danger`                    | One property: a scale step, a theme colour or a colour pair |
| Layout   | `sl-columns`                                    | Structural arrangement                                      |
