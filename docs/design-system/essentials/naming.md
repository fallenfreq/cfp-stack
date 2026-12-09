---
kind: spec
for: [theme, component, content, maintainers]
---

# How classes and tokens are named

This page says how to read a class's or [token](../../glossary.md#token)'s name: what kind it is,
who sets it, and what the [vocabulary](../../glossary.md#vocabulary) promises under any
[theme](../../glossary.md#theme).

**The vocabulary is the contract; the CSS properties a class sets are the theme's choice.** An
`sf-depth-1` may set `background`, `box-shadow` and `border-radius` in one
[theme](../../glossary.md#theme), and `background` and `border` in another. Rules outside the class
don't count on which properties it sets: they wear the class, or read an `--sfx-`
[part](../../glossary.md#part) the class's rules set (naming.md, "For theme and component authors").

The [vocabulary](../../glossary.md#vocabulary) covers what the element alone can't say:
`sf-heading-*` exists because h1–h6 say a heading's place in the document's outline, not how
prominent it looks, and the two can differ. `sf-variant-danger` exists because a `<button>` alone
doesn't say it destroys something.

A component written before a [theme](../../glossary.md#theme) existed looks **consistent** under it,
not necessarily good: a theme that sets `--sf-spacing-xl` to a huge value breaks any component
using `sf-padding-xl` in a tight space. The system keeps each class's meaning the same under
every theme; choosing sensible values for each [scale step](../../glossary.md#scale-step) is left to
good practice.

## Naming convention

A class's kind is told by where the spec's pages list it, not by the shape of its name:
`sf-bg-fg_primary` is a utility, though it has an underscore.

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

The `sf-` classes in four [cascade layers](../../glossary.md#cascade-layer):
[bundles](../../glossary.md#bundle), [variants](../../glossary.md#variant), semantic and utility.

[Tokens](../../glossary.md#token) are CSS [custom properties](../../glossary.md#custom-property):
the values everything else is drawn from. Each starts `--sf-`, and is one of two kinds, told apart
by what separates the parts of its name:

**Range tokens** (a hyphen before the step): each range is a fixed set of
[scale steps](../../glossary.md#scale-step) with one meaning for all of them. The list gives each
range's meaning, its steps, and the classes its steps make.

A [theme](../../glossary.md#theme) sets each step's value; which steps a range has is fixed.

[Scale steps](../../glossary.md#scale-step) are named in three ways. **Named** steps (`xs`, `sm`,
`md`, `lg`; `tight`, `normal`, `wide`) say an amount: a [theme](../../glossary.md#theme) sets their
values, and their order is fixed by what the names mean. Steps **numbered by an outside order**
(`depth-0..3`, `heading-1..3`, `loudness-1..3`) follow an order from outside the system (how far
above the page a box seems, the document's outline, how much attention something asks for), and the
numbers mean that order. Steps **numbered in no order** (`font-1..3`) are only places: the theme
decides their values, and neighbouring numbers imply no order between them.

**Semantic tokens**: single values, each with a meaning of its own that its name says. A name of
several words joins them with underscores (`--sf-fg_primary`), but for `--sf-shadow-opacity`; a
name of one word stands alone (`--sf-primary`).

A [theme](../../glossary.md#theme) changes a [token](../../glossary.md#token)'s value, and
everything that reads the token follows.

Classes that each set one CSS property from one [scale step](../../glossary.md#scale-step) of a
[range token](../../glossary.md#range-token), named the same way, with a hyphen before the step:

## For theme and component authors

The [custom properties](../../glossary.md#custom-property) a [theme](../../glossary.md#theme) or
component meets, by kind: they look alike but play different roles. The prefix rule:

> `--sf-*`: a value an author could reasonably write in an
> [inline style](../../glossary.md#inline-style).
> `--sfx-*`: only CSS rules write it, for other rules to read.

| Kind                                               | Example                                | Set by                                                                           | Read by                                                         |
| -------------------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [Theme token](../../glossary.md#token)             | `--sf-primary-5`, `--sf-fg_primary`    | The [theme class](../../glossary.md#theme-class) (`.theme-x { --sf-name: ... }`) | Rules in every [cascade layer](../../glossary.md#cascade-layer) |
| [Pair property](../../glossary.md#pair-property)   | `--sf-bg-alpha`, `--sf-shadow-color`   | A utility class in its family; an inline style beats it                          | Another class in the same family                                |
| [Layout channel](../../glossary.md#layout-channel) | `--sf-gap`, `--sf-padding`             | `sf-gap-*` / `sf-padding-*` / `sf-size-*`; never inherited                       | The element that wears the class                                |
| [Part](../../glossary.md#part) the app reads       | `--sfx-line-width`, `--sfx-ring-alpha` | The [root theme](../../glossary.md#root-theme)'s rules; never inherited          | The app's own CSS                                               |

Every other `--sfx-` part is a root theme's own (ours: parts.md) or kept to itself by
the app's [fixed CSS](../../glossary.md#fixed-css); no page or component sets one.
