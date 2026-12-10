import { forBlocks, INSET_DOCUMENT, INSET_DOCUMENT_MOUNT } from './slLayout.js'

// What sl- classes mean together is the maintainer's to decide, not a theme's, so it's
// written here rather than as rules (a rule allows one layout class). Written after the
// DB rules of sl-layout; each selector here already outranks what it competes with.
//   Scrolling cluster — stays on one line, and its items keep their natural width:
//     scrolling replaces both wrapping and squeezing (a squeezed item wraps its own text).
//   Bleed — a child wearing sl-bleed spans its sl-inset parent's margins. An inset that bleeds has
//     the parent's edges, so the parent's inset line carries on through it (a coloured full-bleed
//     box keeps the page line and width limit, not its own padding). Written from the parent
//     (0-3-0) so it only applies where the bleed takes effect and beats the compound selectors for
//     an inset on a surface (0-2-0).
//   Bleed in a document — a document in an inset is padded to the inset line, not a grid
//     (slLayout.ts), so a top-level block that bleeds pulls out of that padding: it takes the mount
//     box's width (--sfx-bleed-width, measured as a length, so an inset surface's 100% resolves)
//     and centres on the document by negative margins. A minimum width, so it beats a width the
//     block sets itself (an image's width: 100%). The mount box is a container (sf-bleed-area) for
//     that measure, and a layout that bleeds collapses by it (the collapse layer); a block that
//     bleeds is the container for what's inside it. A full-bleed box carries the inset line on as
//     above; a bar's own padding (sl-inset-line) reads the document, not the bleed, so it's set
//     from the bleed's width. Specificities match the inset's rules, and the bar's comes before the
//     pinned edges, so pinning still wins.
//   Pinned edges — an edge that holds a pinned element has no padding: pinned means flush
//     to that edge; padding there leaves a strip where content scrolls past beside it.
//     Other edges keep their padding. Nested caveat: docs/design-system/essentials/scroll-areas.md,
//     "Caveat — nested scroll areas", "Theme authors".

// A top-level block that bleeds out of a document in an inset. One class's specificity, as
// sl-bleed has; the collapse layer reads it too.
export const BLEEDS_FROM_DOCUMENT = `:where(${INSET_DOCUMENT}) > .sl-bleed`

export const SL_COMBINED = `@property --sfx-bleed-width {
	syntax: '<length>';
	inherits: true;
	initial-value: 0px;
}

@layer sl-layout {
	.sl-cluster.sl-scroll-x { flex-wrap: nowrap; }
	.sl-cluster.sl-squeeze { flex-wrap: nowrap; }
	${forBlocks('.sl-cluster.sl-scroll-x > *')} { flex-shrink: 0; }
	${forBlocks('.sl-inset > .sl-bleed')} { grid-column: full; }
	${forBlocks('.sl-inset > .sl-bleed.sl-inset')} { --sfx-inset-margin: inherit; --sfx-inset-width: inherit; }
	${INSET_DOCUMENT_MOUNT} { container: sf-bleed-area / inline-size; }
	${INSET_DOCUMENT} { --sfx-bleed-width: 100cqi; }
	${BLEEDS_FROM_DOCUMENT} { margin-inline: calc((100% - var(--sfx-bleed-width)) / 2); min-width: var(--sfx-bleed-width); }
	${BLEEDS_FROM_DOCUMENT}.sl-inset { --sfx-inset-margin: inherit; --sfx-inset-width: inherit; }
	${BLEEDS_FROM_DOCUMENT}.sl-inset-line { padding-inline: calc((var(--sfx-bleed-width) - 100%) / 2); }
	.sl-scroll-x:has(.sl-pin-left) { padding-left: 0; }
	.sl-scroll-x:has(.sl-pin-right) { padding-right: 0; }
	.sl-scroll-y:has(.sl-pin-top) { padding-top: 0; }
	.sl-scroll-y:has(.sl-pin-bottom) { padding-bottom: 0; }
}
`
