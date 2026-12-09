---
kind: spec
for: [theme, component, content, maintainers]
---

# Text

This page covers how text looks: its sizes, the space between its lines and letters, its weight
and typefaces, and how prominent a heading is.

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
--sf-weight-*     How heavy text is, from lightest to heaviest
                  steps: 1, 2, 3, 4
                  classes: sf-weight-*
--sf-font-*       The theme's typefaces: 1 for the page's text, 2 and 3 for the theme to use where
                  it wants, mono for code
                  steps: 1, 2, 3, mono
                  classes: sf-font-*
```

<!-- end token list -->

<!-- begin token list: --sf-icon_scale -->

```text
--sf-icon_scale   How big an icon is, as a multiple of the size of the text it sits with
```

<!-- end token list -->

**Headings**: how prominent a heading looks. `<h1>` to `<h6>` say where a heading sits in the
page's outline; these classes say how prominent it looks, and the two don't always match: an
`<h1>` in a deeply nested section may need to look like `sf-heading-2`:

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

A heading wears one at most: it has one prominence.

## Utility — `sf-utility`

```text
sf-text-xl         font-size:       var(--sf-text-xl)
sf-leading-snug    line-height:     var(--sf-leading-snug)
sf-tracking-wide   letter-spacing:  var(--sf-tracking-wide)
sf-font-1          font-family:     var(--sf-font-1)
sf-weight-3        font-weight:     var(--sf-weight-3)
```
