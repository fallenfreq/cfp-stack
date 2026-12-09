---
kind: spec
for: [component, maintainers]
---

# Component blocks

**Rules are written for the page's HTML.** [Theme](../glossary.md#theme) rules and the
[fixed CSS](../glossary.md#fixed-css) of `sl-` classes are written as if a
[block](../glossary.md#block)'s child blocks were its
[direct children](../glossary.md#direct-child), as the page's HTML has them
(`.sf-divide-y > * + *`, `.sl-inset > .sl-bleed`).

- **"After any block" means after a shown block.** A
  [sibling combinator](../glossary.md#combinator) from any [block](../glossary.md#block) to a
  later one (`* + X`, `* ~ X`) is also written once for each range of widths that the
  [breakpoints](../glossary.md#breakpoint) mark out, after a block shown in that range, so a block
  hidden at this width isn't counted (responsive.md). A [placed box](../glossary.md#placed-box)
  (`sl-over`) isn't counted either, before or after. Only a rule from "any block" is written this
  way: in `h2 + p`, a block hidden between the two still counts, as CSS can't say "the nearest
  shown block before it is a heading".
- A rewritten rule keeps its [specificity](../glossary.md#specificity).
- **What can't be rewritten:** a `:has()` inside another `:has()` (the browser would drop the
  whole rule), a `:has()` or a child or sibling [combinator](../glossary.md#combinator) inside
  `:not()`, `:is()` or `:where()`, a sibling combinator at the start of a `:has()`, and a
  selector that already names the two boxes' markers (`data-node-view-wrapper`,
  `data-node-view-content`). A [theme](../glossary.md#theme) rule like that is written into the
  stylesheet as it is, with a warning, and misses
  [component blocks](../glossary.md#component-block); [fixed CSS](../glossary.md#fixed-css) like
  that throws an error as soon as the code loads.
