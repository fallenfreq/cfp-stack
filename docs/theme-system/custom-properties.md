---
kind: spec
for: [theme, component]
---

# Custom property conventions

The custom properties a theme or component meets, by kind: they look alike but play different
roles. The prefix rule:

> `--sf-*` — a value an author could reasonably write inline.
> `--sfx-*` — only rules write this; internal rule-to-rule contract.

| Kind               | Example                                | Set by                                                     | Read by                          |
| ------------------ | -------------------------------------- | ---------------------------------------------------------- | -------------------------------- |
| Theme token        | `--sf-primary-5`, `--sf-fg_primary`    | Theme class (`.theme-x { --sf-X: ... }`)                   | Rules across every layer         |
| Composition slot   | `--sf-bg-alpha`, `--sf-shadow-color`   | Utility class (with reset); a page's own style beats it    | Carrier class in the same family |
| Layout channel     | `--sf-gap`, `--sf-padding`             | `sf-gap-*` / `sf-padding-*` / `sf-size-*`; never inherited | The element that wears the class |
| Part the app reads | `--sfx-line-width`, `--sfx-ring-alpha` | The root theme's rules; never inherited                    | The app's own CSS                |

Every other `--sfx-` part is a root theme's own (ours: root-theme/parts.md) or kept to itself by
the app's fixed CSS; no page or component sets one.

## Parts the app reads

Three `--sfx-` parts are read by the app's own CSS, the same under every root theme, so a root
theme that draws what they describe passes them. Each is registered as not inherited, so a
box's part doesn't reach the boxes inside it.

| Part               | Says                                                                 | Read by                                                  | Unset           |
| ------------------ | -------------------------------------------------------------------- | -------------------------------------------------------- | --------------- |
| `--sfx-line-width` | how wide the line round an element is                                | high contrast's focus ring, drawn outside the line       | `--sf-stroke-2` |
| `--sfx-line-gap`   | the gap between that line and the element                            | the same ring; a swatch's focus outline in high contrast | no gap          |
| `--sfx-ring-alpha` | the focus ring's strength: 0 for a look that shows focus another way | the default focus outline                                | full            |

## Theme tokens

The vocabulary a theme owns. Semantic (underscore: `--sf-fg_primary`) or scale (hyphen:
`--sf-primary-5`, `--sf-radius-2`). Full details in [Tokens](tokens.md).

## Composition slots

Let two classes compose a single CSS property without inline style. The carrier class
declares the property with a slot; a sibling class fills the slot.

```css
@layer sf-utility {
	.sf-bg-primary-5 {
		--sf-bg-alpha: 1; /* reset */
		background-color: rgb(var(--sf-primary-5) / var(--sf-bg-alpha));
	}
	.sf-bg-alpha-3 {
		--sf-bg-alpha: var(--sf-alpha-3); /* fills slot */
	}
}
```

The reset on the carrier is required — otherwise removing the alpha class leaves
whichever alpha value last cascaded in.

Same-family pairs: `sf-bg-*` + `sf-bg-alpha-*`, `sf-color-*` + `sf-color-alpha-*`,
`sf-border-*` + `sf-border-alpha-*`, `sf-shadow-color-*` + `sf-shadow-alpha-*`.

The shadow family is a two-hop: `sf-shadow-<size>` reads `--sf-shadow-color`;
`sf-shadow-color-*` writes `--sf-shadow-color` as an expression that itself reads
`--sf-shadow-alpha`; `sf-shadow-alpha-*` fills that inner slot. Because `--sf-shadow-color`
is a composition slot (not a part only rules write), a page's own
`style="--sf-shadow-color: ..."` beats every layer.

## Layout channels

Cross the `sf-` / `sl-` subsystem boundary. `sf-gap-md` sets `--sf-gap`; `sl-stack` on the
same element reads it. Both channels are registered as not inherited (`@property … inherits:
false`, in the fixed reset), so a spacing class applies to the element that wears it and nothing
inside takes it on: a stack inside a stack keeps its own gap, and a button inside a spaced row
keeps its own.

Every reader gives its own default — `gap: var(--sf-gap, var(--sf-spacing-md))` on the
layouts, `var(--sf-padding, var(--sf-spacing-2xs))` on the compact units — or none where an
unset value already means no spacing (`sl-center`'s side padding, `sl-stack`'s padding).
Only as the whole value can a reader go without one: as part of a larger value
(`calc(var(--sf-padding) + 1rem)`), an unset channel drops the whole value, not just its part.
Chrome classes set `--sf-padding` on themselves and read it, so `sf-size-*` on the same element
changes it. `sl-stack` reads it as a default in the lowest layer, so padding the theme gives the
same box wins; a centred stack (`sl-center`) keeps to its side padding.

Channels look like tokens because they share the `--sf-*` prefix, but they are runtime
slots filled by classes, not theme values.

Component-internal layout (gap between icon and label inside a button, controls inside
a picker) uses the channel with a scale-step default: `gap: var(--sf-gap, var(--sf-spacing-xs))`.
`sf-gap-*` on that same element overrides it. The raw scale step alone
(`var(--sf-spacing-xs)`) is not the pattern — it closes off the override.
