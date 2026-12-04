---
kind: spec
for: [theme, component, content, maintainers]
---

# sl- layout subsystem

Arrangement has its own prefix because it's a separate concern from appearance. Both
prefixes coexist on the same node:

```html
<div class="sl-columns sf-depth-1 sf-variant-featured sf-gap-lg"></div>
```

`sf-*` utilities set runtime variables that `sl-*` primitives read; the reverse is not
a pattern.

The maintainer defines what `sl-` classes do; a theme changes layout only through the
tokens they read (gap, page margin, padding, breakpoints). What two `sl-` classes mean
together (a cluster that scrolls, a bleed inside an inset) is part of that definition,
not a theme rule.

So their CSS is fixed, emitted by the generator after the root theme's rules: what each class
does (`api/src/domain/css/slLayout.ts`), image fit (`slObject.ts`), classes together
(`slCombined.ts`), and collapse, built from the theme's breakpoint tokens. The class names
are in the DB vocabulary. A theme's own rules on `sl-` classes set looks only — the
hidden scrollbar on `sl-scroll-x`, a scroll frame's arrows. Nothing enforces that yet: a
non-root theme's rules are scoped (`@scope`), and a scoped rule beats an unscoped one of
equal specificity, so a theme rule setting an `sl-` class's layout would win. Holding
themes to looks is a job for the validator (not built; see validator-rules.md).

## Layout primitives

Nine structural patterns:

```text
sl-stack      vertical stack
sl-cluster    horizontal wrap
sl-columns    grid — equal or custom ratio via --sl-cols
sl-split      one fixed-width side, one flexible side
sl-center     max-width centering
sl-inset      vertical stack with side margins a child can reach into (sl-bleed)
              and content lines up with (sl-inset-line)
sl-cover      fills at least 100dvh with content centred — empty states,
              hero sections, standalone forms. Override via --sl-cover-min
sl-grid       auto-responsive — fills with as many columns as fit at a minimum width
              (--sl-min, default 250px)
sl-aspect     aspect-ratio container — ratio configured via --sl-aspect
```

**One arrangement per box.** A box takes one of the classes that arrange what's inside it:
`sl-stack`, `sl-cluster`, `sl-columns`, `sl-split`, `sl-grid`, `sl-inset`, `sl-cover` or
`sl-row` (below), the layouts the fixed CSS lists (`GAP_LAYOUTS` in `shared/layouts.ts`), or
`sl-scroll-frame`, which wraps one scroll area (scroll-areas.md) and spaces
nothing with a gap, so it's off that list (`ARRANGEMENTS` there has both). Two on one box
clash where they set the same thing, so the box gets parts of each: Columns that are also a
frame are one column. For two, put one box in the other. `sl-center` and `sl-aspect-*` don't
arrange what's inside: one makes the box a centred column, the other gives it a shape, so either
goes with an arrangement. The Centre block
is `sl-center sl-stack`, a centred column whose blocks are spaced as a stack's (a centred stack
is padded only at its sides). A component block counts its component's own: a Stack and a Centre
stack their blocks, and Columns, Split and Cover arrange theirs, so none takes another, `sl-row`
and `sl-inset` included. A Card has none of its own, so for a row or a band use a Card or a
plain block.

Alignment modifiers compose with any layout. On every layout x is sideways and y is up and
down. `sl-cover` centres by default.

```text
sl-align-y-start   top
sl-align-y-center  middle
sl-align-y-end     bottom
sl-align-x-start   left
sl-align-x-center  centre
sl-align-x-end     right
```

Aligned sideways, a layout's items take their content's width instead of the full width.
On a stack, y alignment shows only when the stack is taller than its content. On `sl-over`
they say where the box sits (placing-over.md).

A row of items side by side (`sl-columns`, `sl-split`, `sl-grid`, `sl-row`) stretches them to
its height unless it's aligned. A shape (`sl-aspect-*`) counts as a height of the block's own:
a block with one keeps its shape at the top of the row instead of stretching (and widening to
keep its shape). A centred column (`sl-center`) is as wide as its measure allows in a row, a
stack or an inset, not as wide as its text; in a layout aligned sideways it takes its
content's width, as the other items do.

**A picture's space before it loads.** Until its file arrives a picture has no height, and
the page grows when it does, unless it has a size of its own: its width and height in the
HTML (the file's), a shape with a fill (`sl-aspect-*` with `sl-object-cover`, `-contain` or
`-fill`), or a frame with a shape and a fill that it's the only block of. A shape alone isn't
enough: the width still comes from the file. A size in the picture's own style doesn't count,
so there's one way to give a picture its size (owner, 2026-11-09). A frame is a plain box or
a block with a layout: a Card with none keeps its blocks in a box of its own (only a layout's
content box steps aside, component-blocks.md), which the fill doesn't reach, so a Card that frames
a picture takes a layout too, such as Stack, as it always has (owner, 2026-11-09). The shapes
and those fills are listed once in `shared/layouts.ts` (`SHAPES`, `FILLS`), which the fixed
CSS and the validator read.

**Rows that share columns** — `sl-row` on a child of a grid layout (`sl-split`,
`sl-columns`, `sl-grid`) makes it span every column and put its own children on the
parent's columns. Separate row elements then line up as if their cells were in one grid:
name/field forms, key/value lists, menus with a shortcut column.

```html
<div class="sl-split sf-gap-2xs">
	<div class="sl-row sl-align-y-center">
		<label for="a">Name</label>
		<input id="a" />
	</div>
	<div class="sl-row sl-align-y-center">
		<label for="b">Longer name</label>
		<input id="b" />
	</div>
</div>
```

- A row's children fill the columns in order; extras wrap onto a new line within the row.
  Wrap a group (input plus buttons) in one element to keep it in one cell.
- The parent's gaps and collapse apply: `sl-split sl-collapse-sm` stacks each name above
  its field on narrow widths.
- It only changes where cells are drawn. Reading and tab order stay the source order —
  don't reorder cells visually. Screen readers don't hear rows and columns; data you
  navigate as a table stays a `<table>`.

`sl-columns` and `sl-split` are not variants of each other. Columns is proportional
(equal or custom ratios via `--sl-cols: 1fr 2fr`). Split is fixed-plus-flexible — one
side holds its width, the other takes the rest.

## Theme contract

Themes can influence layout **metrics** via the tokens layout primitives read — gap,
padding, max-width, minimum column width, and the page margin (`--sf-spacing_page`).
Authors set these through `sf-` utility classes (`sf-gap-md`, `sf-padding-lg`); themes
decide what each scale step resolves to. Chrome padding must go through `--sf-padding`
(classes.md, "Size"), since insets read it.

Themes cannot change layout **behaviour**. `sl-columns` is always a grid. `sl-split` is
always fixed-plus-flexible. No theme can make `sl-stack` horizontal.
