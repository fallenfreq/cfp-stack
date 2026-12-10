---
kind: spec
for: [theme, component, content, maintainers]
---

# Text

A [theme](../../glossary.md#theme) sets how text looks: its sizes, line height (leading), letter
spacing (tracking), weights and typefaces, each a range of [tokens](../../glossary.md#token). A page
builder picks a step with a class named after its token, such as `sf-text-xl` for a size, and says how
prominent a heading looks with an `sf-heading-*` class.

<!-- begin token list: --sf-text-* --sf-leading-* --sf-tracking-* --sf-weight-* --sf-font-* -->

```text
--sf-text-*       How big text is, from smallest to largest
                  steps: xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl, 7xl, 8xl, 9xl
                  classes: sf-text-*
--sf-leading-*    How far apart the lines of a paragraph sit, from tightest to loosest
                  steps: none, tight, snug, normal, relaxed, loose
                  classes: sf-leading-*
--sf-tracking-*   How far apart letters sit, closer or wider than the font's own spacing
                  steps: tight, normal, wide
                  classes: sf-tracking-*
--sf-weight-*     How heavy text is
                  steps: 1, 2, 3, 4
                  classes: sf-weight-*
--sf-font-*       The theme's typefaces: 1 for the page's text, 2 and 3 for the theme to use where
                  it wants, mono for code
                  steps: 1, 2, 3, mono
                  classes: sf-font-*
```

<!-- end token list -->

An icon is sized from the text it sits with, by one token that has no class:

<!-- begin token list: --sf-icon_scale -->

```text
--sf-icon_scale   How big an icon is, as a multiple of the size of the text it sits with
```

<!-- end token list -->

## Utility classes

Each class sets one CSS property to one [scale step](../../glossary.md#scale-step) of its range,
and is named as its [token](../../glossary.md#token) is (naming.md, "Naming convention"):

```text
sf-text-xl         font-size:       var(--sf-text-xl)
sf-leading-snug    line-height:     var(--sf-leading-snug)
sf-tracking-wide   letter-spacing:  var(--sf-tracking-wide)
sf-font-1          font-family:     var(--sf-font-1)
sf-weight-3        font-weight:     var(--sf-weight-3)
```

## Headings

`<h1>` to `<h6>` say where a heading sits in the page's outline; an `sf-heading-*` class says how
prominent it looks. The two don't always match: an `<h1>` in a deeply nested section may need to
look like `sf-heading-2`. Each heading class is a [bundle](../../glossary.md#bundle): it sets
several CSS properties together, and the [theme](../../glossary.md#theme) picks which.

<!-- begin class list: sf-heading-1 sf-heading-2 sf-heading-3 -->

```text
sf-heading-1   The most prominent heading, whatever its place in the outline (h1–h6)
               e.g. a page's title
sf-heading-2   A heading one step less prominent
               e.g. a section's title
sf-heading-3   A heading two steps less prominent
               e.g. a title within a section
```

<!-- end class list -->

A heading wears one heading class at most: it has one prominence. Without one, it wears its
level's. A page's headings are h1 to h3, as the editor has no h4 to h6 (page-format.md, "Blocks");
an h4 to h6 elsewhere, such as in a component's template, wears a heading class only where one is
written on it. Only a heading (h1–h6) wears one: larger body text takes a text size instead, such
as `sf-text-lg` for a lead paragraph.

A [text style](../../glossary.md#text-style) class on a heading wins over its heading class where
both set the same thing: `sf-text-5xl` on a heading wearing `sf-heading-1` makes it that size.

## For theme and component authors

**Cascade layers.** Heading classes are [bundles](../../glossary.md#bundle), in the `sf-bundle`
[cascade layer](../../glossary.md#cascade-layer). The utility classes are in `sf-utility`, a later
layer, so where a heading class and a utility class set the same property on one element, the
utility class wins (cascade-layers.md).

**Font values.** A `--sf-font-*` [token](../../glossary.md#token)'s value is a CSS `font-family`
value, typefaces from first choice to last, such as `Georgia, serif`: `sf-font-*` sets
`font-family` to it. A [theme](../../glossary.md#theme) can't load a typeface, as its rules set
properties on classes and elements and it has no `@font-face`; a typeface the page doesn't already
load shows as the next in the list that the reader's device has.
