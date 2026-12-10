---
kind: spec
for: [theme, component, content, maintainers]
---

# How classes and tokens are named

The design system names two things: classes, which go on an element (`sf-depth-1`, `sl-columns`),
and [tokens](../../glossary.md#token), values the [theme](../../glossary.md#theme) sets for
classes to read (`--sf-text-xl`). Each class and token is one of a few kinds, and its kind says
who sets it.

**The vocabulary is the contract; the CSS properties a class sets are the theme's choice.** An
`sf-depth-1` may set `background`, `box-shadow` and `border-radius` in one
[theme](../../glossary.md#theme), and `background` and `border` in another.

The [vocabulary](../../glossary.md#vocabulary) gives elements meanings HTML can't: `sf-heading-*`
exists because h1–h6 say a heading's place in the document's outline, not how prominent it looks,
and the two can differ. `sf-variant-danger` exists because a `<button>` alone doesn't say it
destroys something.

## Naming convention

Each class is one of these kinds:

| Kind                                       | Examples                                        | Meaning                                                                                                                                                                                              |
| ------------------------------------------ | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Element                                    | `sf`, `sf-chip`                                 | Gives an element the theme's look for it, or names a thing HTML has no element for (an [element marker](../../glossary.md#element-marker))                                                           |
| [Bundle](../../glossary.md#bundle)         | `sf-depth-1`, `sf-heading-2`                    | Several looks set together for one meaning                                                                                                                                                           |
| Bundle                                     | `sf-boundary`, `sf-boundary-top`, `sf-divide-y` | Sets it apart on its own sides, or its children from each other                                                                                                                                      |
| [Variant](../../glossary.md#variant)       | `sf-variant-featured`                           | Changes a bundle to show what role its element plays                                                                                                                                                 |
| [State](../../glossary.md#state-class)     | `sf-on-hover`                                   | How a person can use it or is using it                                                                                                                                                               |
| [Context](../../glossary.md#context-class) | `sf-is-overflow-right`, `sf-flush`              | A situation it's in, set by code or written by the author                                                                                                                                            |
| Semantic                                   | `sf-fg_primary`                                 | One property, set to the [semantic token](../../glossary.md#semantic-token) it's named after                                                                                                         |
| Utility                                    | `sf-text-xl`, `sf-bg-danger`                    | One property: a [scale step](../../glossary.md#scale-step) of a [range token](../../glossary.md#range-token), a [theme](../../glossary.md#theme) colour, or one of a pair of classes making a colour |
| Layout                                     | `sl-columns`                                    | How boxes are arranged                                                                                                                                                                               |

A class's kind is told by where the spec's pages list it, not by the shape of its name:
`sf-bg-fg_primary` is a utility, though it has an underscore like a semantic class. Each kind has
a [cascade layer](../../glossary.md#cascade-layer) of its own, named after it (`sf-bundle`,
`sf-utility`, `sl-layout`), and where classes of different kinds set the same property, the one in
the later layer wins (cascade-layers.md).

[Tokens](../../glossary.md#token) are CSS [custom properties](../../glossary.md#custom-property):
the values everything else is drawn from. Each starts `--sf-`, and is one of two kinds, told apart
by what separates the parts of its name.

**Range tokens** (a hyphen before the step) come in ranges, each a fixed set of
[scale steps](../../glossary.md#scale-step) with one meaning for all of them: `--sf-text-xs` to
`--sf-text-9xl` are all text sizes. A [theme](../../glossary.md#theme) sets each step's value;
which steps a range has is fixed.

Scale steps are named in four ways. **Named** steps (`xs`, `sm`, `md`, `lg`; `tight`, `normal`,
`wide`) say an amount: a theme sets their values, and their order is fixed by what the names mean.
Steps **numbered by an outside order** (`depth-0..3`, `heading-1..3`, `loudness-1..3`) follow an
order from outside the system (how far above the page a box seems, the document's outline, how
much attention something asks for), and the numbers mean that order. Steps **numbered along a
scale** (`weight-1..4`, `radius-0..3`, `stroke-1..3`, the colour shades `primary-1..9` and
`surface-0..9`, `alpha-1..9`, `opacity-1..7`) are steps of a scale from one value to another, each
value set by the theme. Steps **numbered in no order** (`font-1..3`) are only places: the theme
decides their values, and neighbouring numbers imply no order between them.

Most ranges make utility classes, each setting one CSS property from one step, and ending in a
hyphen and the step as the range's own names do: `sf-text-xl` sets `font-size` to `--sf-text-xl`.

**Semantic tokens** are single values, each with a meaning of its own that its name says. A name
of several words joins them with underscores (`--sf-fg_primary`), but for `--sf-shadow-opacity`; a
name of one word stands alone (`--sf-primary`).

Each [token](../../glossary.md#token) is listed on the page for its subject, such as text.md for
the text sizes, with its meaning and the classes it makes (a range with its steps); Every token
lists them all (tokens.md).

A [theme](../../glossary.md#theme) changes a token's value, and everything that reads the token
follows. So a component written before a theme existed looks **consistent** under it, not
necessarily good: a theme that sets `--sf-spacing-xl` to a huge value breaks any component using
`sf-padding-xl` in a tight space. The system keeps each class's meaning the same under every
theme; choosing sensible values for each [scale step](../../glossary.md#scale-step) is left to
good practice.

## For theme and component authors

Your own CSS never assumes which properties a class sets, as the
[theme](../../glossary.md#theme) chooses them: `sf-depth-1` may have no `background` at all. To
give an element a class's look, put the class on it; to build on that look, read an `--sfx-`
[part](../../glossary.md#part) that the class's rules set.

The [custom properties](../../glossary.md#custom-property) a theme or component meets look alike
but play different roles. Their prefix says who may write them:

> `--sf-*`: a value an author could reasonably write in an
> [inline style](../../glossary.md#inline-style).
> `--sfx-*`: only CSS rules write it, for other rules to read.

They come in four kinds:

| Kind                                               | Example                                | Set by                                                                                        | Read by                                                         |
| -------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [Theme token](../../glossary.md#token)             | `--sf-primary-5`, `--sf-fg_primary`    | The [theme class](../../glossary.md#theme-class) (`.theme-x { --sf-name: ... }`)              | Rules in every [cascade layer](../../glossary.md#cascade-layer) |
| [Pair property](../../glossary.md#pair-property)   | `--sf-bg-alpha`, `--sf-shadow-color`   | A utility class in its family; an inline style beats it                                       | Another class in the same family                                |
| [Layout channel](../../glossary.md#layout-channel) | `--sf-gap`, `--sf-padding`             | `sf-gap-*` / `sf-padding-*`, or a theme's [bundle](../../glossary.md#bundle); never inherited | The element that wears the class                                |
| [Part](../../glossary.md#part) the app reads       | `--sfx-line-width`, `--sfx-ring-alpha` | The [root theme](../../glossary.md#root-theme)'s rules; never inherited                       | The app's own CSS                                               |

Pair properties are explained in colour.md, "Pair properties"; layout channels in spacing.md,
"Layout channels"; and the parts the app reads in docs/design-system/themes/README.md, "Parts the
app reads". Every other `--sfx-` part belongs to a root theme, for its own rules (our root theme's
are in parts.md), or to the app's [fixed CSS](../../glossary.md#fixed-css), which keeps it to
itself; no page or component sets one.
