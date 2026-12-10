# Plan: the design system's docs, shaped like Vue's

The design system's pages are split by how the system works inside: a page of tokens, one of
classes, one of custom properties, one of cascade layers. A reader comes with a subject or a task
(colour, spacing, a card, a theme) and finds it spread over several pages. This plan shapes the
docs as Vue's are: a Guide in one reading order, from the essentials to the in-depth, with pages
named in the reader's words; and a Reference apart, made from the data. Less is more: no page,
section or mechanism that a reader doesn't need. From the owner's proposal of 2026-12-09, three
reviews, and the owner's steer: Vue's docs, less is more, one source of truth, examples last.
Deleted when done, as every plan is.

## What a reader sees

| Today                                                                                                                        | After                                                                                                               |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Pages by the system's insides: tokens, classes, custom properties, cascade layers                                            | A Guide by subject, in one order: Introduction, Essentials, Components, Themes                                      |
| A colour's token on the tokens page, its classes on the classes page, its pair property on the custom properties page        | One page per subject (colour, text, spacing, corners and shadows): how to use it, then how CSS authors work with it |
| A theme author changing card colours and corners reads six pages; the page on what a theme is comes 14th of 17 on their list | The Introduction says what each author reads and skips; Themes says how to write a theme's CSS                      |
| A component author's rules are on the tokens, custom properties and layers pages                                             | Gathered in the Components section, citing the few that stay with their subject                                     |
| A content author's first three pages are the vocabulary's governance and theme CSS                                           | Essentials: each page's use first, the CSS details in its last section                                              |
| The site's docs page shows bare titles in the system's own words; a citation of another page is plain text                   | The Guide in order, titled in readers' words, Previous and Next on each page, every citation a link                 |
| The same rule written on three or four pages                                                                                 | Written once, on its subject's page; others cite it                                                                 |
| No way to look up a class or token by name                                                                                   | A Reference made from data: every class, every token, the validator's rules, the glossary                           |
| The folder is `docs/theme-system/`, its overview titled "The sf/sl Design System"                                            | `docs/design-system/`, "design system" throughout                                                                   |

## How Vue's docs work

Checked on vuejs.org (2026-12-09):

- **A Guide and an API reference, apart.** The Guide explains in prose; the reference is a bare,
  filterable list of everything.
- **One reading order**: Getting Started, Essentials, then in-depth sections, with Previous and
  Next at each page's foot. The Introduction says what to read.
- **Pages of one topic each, named in the reader's words** ("Class and Style Bindings"): a short
  opening, a few headings, code, almost no callouts. Essentials teach use; how it works inside
  waits for the in-depth sections.
- **The tutorial and examples apart** from the Guide.

Our authors don't nest exactly: a theme author needs neither how a component block is written nor
its events, and a component author needs the cascade layers and what a theme may do. So the order
is one, and the Introduction says, for each author, which sections to read and which parts to
skip, as Vue's Introduction points readers.

## The owner's proposal, and what changed from it

Kept: the structure decided before any move, the maintainers' material apart, a reference for
lookup, a page explaining a subject and citing its rule's home rather than restating it, each
page's purpose and readers agreed before its copy, the rules for working with AI, one page at a
time, each fact checked against the code.

Changed, each with its reason:

- **No separate guides or reading paths per role.** Vue's shape: one order, and each page
  explains its subject and how to use it, so the how-to and the rule can't drift apart. The
  Introduction says what each author reads.
- **Tokens, custom properties and layers aren't a reference section.** Each token goes on its
  subject's page with the classes that use it, as Vue explains a feature where it's used. The
  Reference holds what's made from data.
- **How the parts fit together is the first Essentials page**, "How classes and tokens are
  named", not a concepts page apart: Vue's first Essentials page is its template syntax.
- **No guide to using the editor yet.** Nothing has shipped and the screens still change; help
  stays in the editor for now (`docs/README.md`, "Where things go").
- **"Author", not "designer"**: the approved term; the docs' readers write CSS or classes.
- **No separate audit stage.** The clean and clear-words passes read every page for kind,
  audience, history and wording; three reviews read the whole for structure, placement, repeats
  and contradictions. What's left, whether a reader finds their way, is tested on the result
  (step 8), with findings sorted as the proposal says: move, rewrite, expand, remove or verify,
  and a problem apart from a preference.
- **The rules for adding to the vocabulary stay public**, as GOV.UK publishes its contribution
  criteria, as the Guide's last page; the rules authors need from that section move to their
  pages first. The maintainers' other pages are admin-only, as now.

## Agreed

- **Themes covers writing a theme's CSS** (2026-12-09). Nothing in the app makes or saves a
  theme yet (themes are rows in the seed; the theme API only reads). The Themes page says how to
  write a theme's CSS, the spec's part only (a brand colour and its ink, a card's looks, spacing,
  corners, high contrast); what holds only for a theme built on our root theme (its bridges) is
  in a section of the root theme's page, which Themes cites. How a theme reaches a site is open
  work (the to-do), and Themes keeps "where a theme is stored is up to the app".
- **Examples come last** (step 9), after the structure and copy are right. Writing a theme's CSS
  gets its words in step 7 and its CSS in step 9.

- **The names** (2026-12-09): the section names, page titles and folder names below.
- **Numbered scales say no direction** (2026-12-10). `weight`, `radius`, `stroke`, `primary`,
  `surface`, `alpha` and `opacity` are steps of a scale from one value to another, each value the
  theme's; their meanings no longer say which end is 1. Nothing enforces an order, and a theme
  may use a scale its own way (a glass theme see-through where others are solid) by its tokens
  alone. Changing the vocabulary's rule for a new numbered scale, which says an idea's own
  direction is named, follows on its page's turn.

## The structure

In `docs/design-system/`, a folder per section. Each page has `kind:` and `for:`; `for:` decides
which pages the site shows to everyone and which only to admins, and is the one record of whom a
page is for. Each entry gives the page's title, its purpose (what a reader can do after it) and
what it's made from; a section's readers are given once. "Whole" means every section of today's
page; a section named elsewhere is taken out of it. A section of today's page is named by its
heading or bold lead; a paragraph without one by what it says. A today's page's own opening goes,
replaced by its new page's (step 4).

An Essentials page about a value (colour, text, spacing, corners) holds, first, what a page
builder uses (the classes and what they mean), and last a section "For theme and component
authors" with how its tokens and classes are written in CSS. The move puts each paragraph in one
part or the other, as its entry says.

### Introduction

- **`README`, "Introduction".** All four readers. Purpose: know what the system is, its three
  authors, and which sections and parts each reads or skips. From `README.md`: its opening and
  two prefixes, Three actors (the theme author's paragraph to Themes, a line left in its place),
  and its page list, which becomes the Guide's contents.

### Essentials

All four readers. In this order:

- **`essentials/naming`, "How classes and tokens are named".** Purpose: read any class or token's
  name and know what kind it is, who sets it, and what the vocabulary promises under any theme.
  From: `vocabulary`, Naming convention, what the vocabulary covers that an element can't
  say, and the three ways scale steps are named; `tokens`, its two kinds' lead paragraphs, "a
  theme sets each step's value; which steps a range has is fixed", and "a theme changes a
  token's value, and everything that reads the token follows"; `classes`, its opening line
  (the four layers), "The vocabulary is the contract", and Utility's opening sentence;
  `README.md`'s last paragraph ("consistent, not necessarily good"). For theme and component
  authors: `custom-properties`'s opening, kinds table, and its paragraph on the other `--sfx-`
  parts.
- **`essentials/layout`, "Layout".** Purpose: arrange boxes, and know what a theme can and can't
  change about layout. `layout.md`, whole: the layout contract stays here; Themes cites it.
- **`essentials/side-margins`, "Side margins and full-width boxes".** Purpose: line content up
  with the page and let a box reach the screen's edges. `side-margins.md`, whole; with
  `tokens`'s `--sf-spacing_page` and `--sf-width_page`, which its "How wide the margins are"
  explains.
- **`essentials/responsive`, "Responsive layouts".** Purpose: make a layout stack or hide by its
  container's width. `responsive.md`, whole.
- **`essentials/scroll-areas`, "Scrolling and pinned bars".** Purpose: make an area scroll and
  pin a bar to its edge. `scroll-areas.md`, whole; Components cites its component author part.
- **`essentials/placing-over`, "Placing a box over another".** Purpose: put a badge or overlay
  on a box. `placing-over.md`, whole.
- **`essentials/boxes`, "Depth, loudness, size and variants".** Purpose: pick how prominent a box
  is and what it's for. From `classes`: Bundles' opening sentence, Depth, Loudness, Size,
  Variants.
- **`essentials/colour`, "Colour".** Purpose: pick a colour and its alpha, and know which colour
  is for what. From `tokens`: the `--sf-primary-*`, `--sf-surface-*`, `--sf-alpha-*` and
  `--sf-opacity-*` ranges; the semantic tokens `--sf-fg_primary`, `--sf-fg_inverted`,
  `--sf-surface_page`, `--sf-border_color`, `--sf-border_alpha`, the five colour roles, their
  `_ink` and `fg_on_*` tokens; the paragraph on a colour role's meaning; `classes`, Semantic.
  For theme and component authors: `tokens`'s `fg_on_*` paragraph, "Fill and ink", "Colours
  and alpha" but for "Component authors"; `custom-properties`, Pair properties but for the
  shadow pair's paragraph (its rule that the colour class resets the pair property checked
  first: if only the generator does it, to How it's built).
- **`essentials/text`, "Text".** Purpose: set type sizes, leading, tracking, weight, typefaces
  and headings. From `tokens`: the text, leading, tracking, weight and font ranges and
  `--sf-icon_scale`; `classes`: Headings, and Utility's text rows.
- **`essentials/spacing`, "Spacing".** Purpose: set gaps and padding. From `tokens`: the
  spacing range; `classes`: Utility's gap and padding rows. For theme and component authors:
  Utility's paragraph on layout channels; `custom-properties`, Layout channels but for its
  last paragraph.
- **`essentials/corners-lines-shadows`, "Corners, lines and shadows".** Purpose: set corners,
  line widths, dividing lines, shadows and blur. From `tokens`: the radius, stroke, shadow and
  blur ranges, `--sf-shadow`, `--sf-shadow-opacity`; `classes`: Boundary, Divide, Utility's
  radius and shadow rows. For theme and component authors: Utility's shadow colour paragraph;
  `custom-properties`, Pair properties, the shadow pair's paragraph.
- **`essentials/context-and-states`, "Context and states".** Purpose: show a box's situation and
  how a person is using it. `context-and-states.md`, whole.
- **`essentials/page-format`, "A page's HTML".** Purpose: write or read a page's HTML in its one
  form. `page-format.md`, whole.

### Components

Component authors, theme authors, maintainers.

- **`components/cascade-layers`, "Cascade layers".** Purpose: know which layer CSS goes in and
  which rule wins. `cascade-layers.md`, whole.
- **`components/README`, "Components".** Purpose: know the rules a component's markup and CSS
  follow, write a component block, and know what it must do. From `component-blocks`: all
  but what goes to Themes, with "Writing a component block" kept as a section, and from "Rules
  are written for the page's HTML" its bullet "A layout's content box draws nothing"; its
  sentence "The generator rewrites each rule as it writes the stylesheet" goes, as How it's
  built already says it. From `tokens`, Component authors: a class first, then a token named
  for its use; `custom-properties`, Layout channels, its last paragraph; the last sentence
  of `element-markers.md`'s paragraph on a marker with no rules left (a component's own marker).
  Cites Scrolling's component author part and Themes' rules a component meets.
- **`components/element-markers`, "Element markers".** Purpose: know what each marker names and
  how a theme styles it. `element-markers.md`, whole but for "Admission test" and the paragraph
  on a marker with no rules left (to Changing the vocabulary, its last sentence to Components),
  and "Rules combine on one element, where they can" (to Changing the vocabulary).

### Themes

Theme authors, component authors, maintainers; the root theme's pages theme authors and
maintainers.

- **`themes/README`, "Themes".** Purpose: know what a theme is, what CSS it may write, and write
  one. From: `themes`, whole, with `high-contrast`, whole, as its last section (37 lines:
  a section, not a page); `README.md`'s theme author paragraph; `vocabulary`'s paragraph on a
  theme styling HTML elements; `classes`'s opening example and its rule that a theme uses only
  the spec's tokens; `component-blocks`, "Rules are written for the page's HTML": its opening
  sentences and the bullets "After any block means after a shown block", "A rewritten rule keeps
  its specificity" and "What can't be rewritten"; `custom-properties`, "Parts the app reads";
  and a new section, "Writing a theme's CSS" (Agreed).
- **`themes/root-theme/README`, "Our root theme", and `themes/root-theme/parts`, "Our root
  theme's parts".** Last in Themes, after the spec. Purpose: know our root theme's looks, and
  what a theme built on it must follow. Whole, with a new section "A theme built on ours" holding
  the steps only such a theme takes (its bridges), which Writing a theme's CSS cites.

### Changing the vocabulary

- **`changing-the-vocabulary`, "Changing the vocabulary".** The Guide's last page, public: theme,
  component, maintainers. Purpose: decide whether a class or token joins, and name it. From
  `vocabulary`, "Vocabulary governance", but for what moves to How classes and tokens are
  named and Themes, with the rule for a new numbered scale; `element-markers.md`, Rules combine
  on one element, where they can (a preference for those designing classes and the root theme,
  with its known exceptions listed, as the owner put it), "Admission
  test" and the paragraph on a marker with no rules left; `tokens`, "When a token belongs";
  `classes`'s paragraph on a new bundle family joining.

### Reference

Made from data, apart from the Guide and outside its Previous and Next, as Vue's API reference
is. For everyone. Every name in full, one line each, as a reader searches for the name they saw
(Tailwind lists every class so), never a pattern such as `sf-text-*`.

- **`reference/classes`, "Every class".** A line for each class in the class data: its name, its
  meaning, its Guide page. Then a line for each class the tokens make, each step its own
  (`sf-bg-primary-1`): what it sets, in the usual CSS or design term ("background colour",
  "font size"), kept with its prefix in the token data, its token, and its token's page. The
  token's meaning isn't repeated: it's on Every token.
- **`reference/tokens`, "Every token".** A line for each token, each step of a range its own:
  name, its step, its range's meaning, Guide page.
- **`reference/validator-rules`, "Validator rules".** `validator-rules.md`, whole; its lists are
  made from the rules' code already.
- **The glossary**, `docs/glossary.md`, made from its data, stays where it is, as every doc links
  it; the Reference lists it.

### Maintainers

Admin-only, as now: `maintainers/how-its-built`, `maintainers/references`, `maintainers/todo`,
whole; and `docs/editor.md`, which stays with the app's docs.

`vocabulary`, `custom-properties`, `tokens`, `classes`, `component-blocks`,
`themes` and `high-contrast` go: every section lands above. `custom-properties`'s
"Theme tokens" says only what How classes and tokens are named and the token lists say, so it
goes without a new home.

## Steps

Each step its own commits; the owner hears only the unexpected (below). Pushing waits for the
owner's go-ahead.

1. **The owner approves the names**: sections, page titles, folders. Approved names go in the
   glossary where they're terms.
2. **Groundwork.** The theme system docs plan ends: its "A clean page" rules move to
   `docs/README.md`; its "Later" item 4 (the `--sfx-` parts, the layer order and the `--sl-`
   sizes as data) moves to the to-do, so until it's done the layer order stays typed in three
   places; its item 6 (guides per role) is dropped for this plan's shape; its examples pass and
   item 7 are step 9 here. Then it's deleted. A to-do item: how a theme reaches a site, with the
   theme editor.
3. **The rename.** `docs/theme-system/` becomes `docs/design-system/`, "theme system" becomes
   "design system" in titles and prose, and everything naming the folder follows, in one commit
   with `pnpm test` passing: citations and links; `shared/glossary.ts`'s "More" links;
   `client/src/views/DocsView.vue` (its overview path, and the prefix it adds to a bare page name,
   which fails silently, so the site's order is checked in Chrome); `test/themeDocs.mjs`, the
   examples and glossary-link tests; the folder's Claude rules, renamed
   `.claude/rules/design-system.md`, and the docs hook; `docs/README.md`; the root `README.md`;
   the to-do's "Current state"; memory notes naming the folder. The glossary lint's page list in `eslint.config.js` is made from the
   pages' front matter (the public ones) instead of typed.
4. **Moves.** One target page at a time, from its entry above, words unchanged. Allowed: front
   matter, titles, heading levels, a glossary link's depth (a level deeper in a subfolder), a
   citation where text now on another page was named, and a one-sentence opening per new page
   (listed in the commit for the owner). A throwaway script proves every
   sentence and code line of the old pages lands in exactly one new page, links ignored, bar a
   stated list of what goes on purpose (the old openings, "Theme tokens", the generator sentence).
   The class and token lists split by their markers, which name each member; `pnpm docs:lists`
   refills them. Each glossary term's "More" link goes to its section's new home ("Bundles" to
   Depth loudness size and variants, `tokens`'s "Tokens" to How classes and tokens are named).
   Citations across folders: a bare page name where only one page has it, a `README.md` by its
   path from the repo's root.
5. **The Guide's order and the site.** The Introduction's contents list the sections in order,
   each with its pages' paths; a test checks every Guide page is listed once, in its folder's
   section. For each author the Introduction names the sections to read and the parts to skip
   (content authors: Essentials, without each page's last section; component authors: all but
   the root theme's pages; theme authors: all but Writing a component block), naming sections,
   not pages, as `for:` says which pages. The site's docs page shows the Guide in that order, then
   the Reference, each page by its title; each Guide page ends with Previous and Next, skipping
   what the reader can't open. Every citation becomes a link to its page and section, found as
   the citation test finds it (`shared/docs.ts`, `CITATION`). Admins keep a list of the app's other
   docs. Checked in Chrome as a public reader and as an admin.
6. **The Reference.** `pnpm docs:lists` gains the list kinds for Every class and Every token,
   reading every page's list markers to find each name's page (the per-page docs hook leaves
   these two to `pnpm test`); `pnpm test` checks every class and token is on a Guide page.
7. **Copy, one page at a time.** Each page's purpose and readers agreed first (its entry
   above). Then: it opens with what it covers; a part for one author leads with that author; a
   rule said on another page becomes a citation of it; each section is written as clearly and
   briefly as its own point needs, judged one section at a time, as a simple point needs a
   sentence and a hard one its explanation, example or steps, so a page's sections aren't one
   length or shape (owner, 2026-12-10: no length rule fits every point); a fact is checked in
   the code. Themes gains the words of "Writing a theme's
   CSS", the root theme's page "A theme built on ours". Nothing true dropped: what leaves a page
   is a copy of its home, or lands in it.
8. **Reader walks,** the acceptance test. Three agents at once, one per author, each with a task
   in that author's own words (not the docs' terms), reading only what the site shows a public
   reader. One more reads every page for contradictions between pages and untrue claims. The
   manager checks each finding and sorts it (move, rewrite, expand, remove, verify; problem or
   preference); fixes within the rules below are made, judgement calls go to the owner.
9. **Examples, last.** An inventory of every example (fenced `css` and `html` blocks, examples
   written into prose, the to-do's "For the docs"): what each shows, whose values it uses,
   whether a check runs it, which repeat another. Then rules agreed with the owner: what an
   example is for on each kind of page (on a spec page the form, with values no theme owns, never
   claiming to be ours); which rules must have one; one copy or several, as the docs, the layout
   test cases (`/editor?seed=tests`) and the validator's rule tests each hold HTML today; how a
   `css` example is checked. Then each example kept, fixed, moved or dropped, Writing a theme's
   CSS gets its CSS, and the checks that hold them.
10. **Done.** `docs/README.md`'s tables say the new homes; what's left goes to the to-do; this
    plan is deleted.

**How a step runs.** The session manages; an agent does each target page, one at a time, as
pages share files. Its brief is that page's entry above (or its finding) and the rules below,
never a length target such as "shorter". It runs `pnpm test`, the glossary lint and prettier, and
returns what changed and anything unexpected, without committing. The manager checks the diff
against the entry and the code, commits, and records it under Progress. The owner hears only the
unexpected: a claim found untrue, a fact not checked, content with no home above, a change to
what a rule means, a judgement these rules don't settle.

### Rules for every change

- **Each change answers one entry above or one agreed finding**, and its commit names it.
- **Nothing invented.** A gap is filled only with facts checked in the code or data.
- **Nothing true dropped.** A paragraph leaves only when it's a copy of its home or not its
  page's kind, and then it lands in its home; an untrue one goes to the owner.
- **No rule's meaning changes** without checking the code, and the owner hears of it.
- **Move before rewriting; rewrite before adding.**
- **One source.** A list or fact kept as data is made from it, never typed again.
- **No new term** outside the glossary; a new one is approved by the owner first.
- **Nothing outside the entry.** A problem found on the way joins the findings.
- **A clean page's rules hold** (step 2 moves them to `docs/README.md`), and the guards stay at 0.

## Left after the copy

Small points the copy found on other pages, for the reader walks (step 8) or Done (step 10):

- The glossary's "Overhang" says a badge's; a floating counter has one too. Its "Part" says pages
  and components never set one, not that a theme on our root theme does.
- placing-over.md restates that a component block is two boxes: it could cite
  docs/design-system/components/README.md, "A component block's two boxes".
- The rule that a rule naming several classes goes in the layer of its highest class is only on
  Themes; its natural home is cascade-layers.md. boxes.md and colour.md cite Themes without a
  section.
- naming.md says `heading-1..3` follow the document's outline; text.md says a heading class is
  prominence whatever its place in the outline.
- The to-do's "The vocabulary's name patterns" still calls primary, alpha and weight numbered by
  their own direction: settled by "Numbered scales say no direction" but for its loudness
  question.
- Not checked in a browser: `sl-squeeze` keeping icons' and controls' size (no rule of its own,
  the browser's min-content default); text pasted from another app always carrying more than
  text styles, and Enter inside an inline node doing nothing (page-format.md); Components'
  measured root heights and the Columns-in-a-Split widths.
- Step 9: Themes' `.theme-editorial` example changes `--sf-primary` without `--sf-fg_on_primary`,
  against Colour's rule, and is much like `.theme-flat`.

## Found by the copy

For the owner, each checked in the code; the page's words left as they were until decided:

- `layout.md`, `sl-aspect` takes its ratio from `--sl-aspect`: no rule reads `--sl-aspect`, so
  bare `sl-aspect` does nothing. Its rule went when the four presets came (fd543c06, 2026-07-06),
  whose message meant it to stay as an escape hatch.
- `layout.md`, rows side by side stretch their items "unless aligned", `sl-split` among them: a
  plain `sl-split` puts its sides at the top (`align-items: start`); only the Split block
  stretches. The to-do's "The Split's default alignment" holds the decision.
- `layout.md`: `--sl-template`, which `sl-split` reads for its sides' widths (default
  `auto 1fr`) and the Split block sets, is on no page.
- `colour.md`, Colours and alpha: a colour with an alpha of its own "is drawn at that alpha by its
  classes, and an alpha class still changes it". True of its utility classes; the semantic class
  `sf-border_color` reads `--sf-border_alpha` itself, so `sf-border_color sf-border-alpha-3`
  keeps the theme's alpha. Suggested: "by its utility classes", and Semantic saying a semantic
  class takes no alpha class.
- `corners-lines-shadows.md`, The shadow's colour: `--sf-shadow-color` isn't registered as not
  inherited, unlike the layout channels and the parts the app reads, so `sf-shadow-color-*` on a
  card also colours the shadows of shadowed boxes inside it (a depth-2 menu, an `sf-shadow-sm`
  button) unless they set their own. No page says so. Register it, or say it.
- `context-and-states.md`: "`sf-is-contained` is written by the author (as `sf-is-edge-*` is): an
  element's place in the page doesn't change, so no code needs to find it". The app's components
  set both from code where their place changes (the drag handle over the toolbar, the admin
  list below a width, a sheet's edges on phone or desktop); the page's own table says code or
  the author. Suggested: written by the author where it's a plain fact, or by code while true.
- `page-format.md`, Blocks: "an element wearing a layout class isn't a flow container, so its gap
  alone spaces its children". Only the layouts that space with a gap stop being one (the block
  spacing CSS skips those); a div with `sl-center`, `sl-aspect-*` or `sl-scroll-frame` still
  spaces its blocks by `md`. Suggested: "a layout that spaces its items with a gap".
  The same imprecision in Components, "A layout's content box draws nothing" (only a gap
  layout's content box has `display: contents`; a component whose root is only `sl-center`,
  `sl-aspect-*` or `sl-scroll-frame` keeps a real content box; today's layout blocks all have a
  gap layout), and in layout.md's picture paragraph.
- `page-format.md`, Elements lists `blockquote.sf`, `code.sf`, `ul.sf`, `ol.sf`: a code block's
  `<pre>` wears `sf` too. Suggested: add `pre.sf`.
- `docs/design-system/themes/root-theme/README.md`, "Inks": says the root theme sets an ink to its fill's token where
  the two are equal. In light every ink is a colour of its own (the seed's comment says so); only
  the dark theme sets the brand, warning and success inks to their fills. So a theme on our
  light root theme that changes `--sf-primary` doesn't move the brand ink. Suggested: say the
  dark theme does it, and light's inks are their own, so a theme changing a fill sets its ink.
- Settled on the page: Divide's `> * + *` stays as a rule for every theme, in the theme authors'
  part: the spec's promise that a hidden child leaves no divider holds only for a rule written
  from any child, the form the generator rewrites.

## Fixed before the plan

Found by the reviews, and fixed: `classes`'s example of how themes write their rules labels
its first rule as a root theme's, not ours, as a spec page shows the form, not our root theme's
values; the element markers page's "never inside X" is a preference, "where they can", with its
known exceptions listed (`sf-divide-*`'s children, and a pinned element while content passes
under it); the side margins page's nav row no longer lists `sf-is-sticky` and `sf-is-edge-*` as
part of the layout.

## Progress

- **Planned** (2026-12-09): from the owner's proposal. A first plan, which kept today's pages,
  reviewed and replaced; a second, by subject with guides and paths per author, reviewed and
  simplified to Vue's shape on the owner's steer; that one reviewed, its fifteen findings checked
  and fixed here. The "never inside X" rule a preference with its exceptions listed (owner).
  Next: the names (step 1).
- **Step 1 done** (2026-12-09): the owner approved the section names, page titles and folders as
  listed under "The structure", the two titles in the glossary's terms ("Depth, loudness, size
  and variants", "Context and states") kept. None is a new glossary term. Next: step 2.
- **Step 2 done** (2026-12-09): the theme system docs plan deleted. Its clean-page rules in
  `docs/README.md`, "A clean page"; its parts, layer order and layout sizes as data, and how a
  theme reaches a site, in the to-do's "Bigger work"; two editor questions for the owner and the
  unused-terms test, agreed but not built, in the to-do; four open points of its passes under
  "Found before the copy". Next: the rename (step 3).
- **Step 3 done** (2026-12-09): `docs/design-system/`, "design system" throughout, the Claude
  rules file and memory notes with it. The glossary lint's pages are every public page, from its
  front matter, and `docs/editor.md`, which is linked but for maintainers only. The site's order
  checked in Chrome on a build: each author's list in the overview's order. Found: in the dev
  server (`pnpm dev:vite:client`) /docs is empty, before the rename too: Vite 8 fails to resolve
  the docs folder that `client/plugins/docs.ts` watches as a whole (`addWatchFile(root)`). For
  step 5, which changes the site's docs page. Next: the moves (step 4).
- **Step 4 done** (2026-12-09): every page in its new home. Pages moved whole by a script, the
  rest built by an agent each from its entry, each checked against its entry and committed. A
  throwaway script compared the old pages' sentences, headings, rows, code lines and list members
  with the new pages': each is there once, but for the changes step 4 allows (citations, titles,
  the page list, the old pages' openings, the generator sentence, "Theme tokens"). The rule that
  a colour class resets its pair property went to How it's built: only the generator follows it.
  What the moves left reading oddly is under "Found by the moves". Next: the Guide's order and
  the site (step 5).
- **Step 5 done** (2026-12-09): the Introduction's page list is the Guide's contents (The Guide:
  Essentials, Components, Themes, Changing the vocabulary; then Reference and For maintainers),
  each page by its path and title, and "What to read" names each author's sections and the parts
  they skip. A check finds every page listed once, in its folder's section, by its title (it
  replaces the old "lists every page" check). /docs shows the Introduction, then its contents,
  only what the reader can open, then an admin's other docs; each Guide page ends with Previous
  and Next. Every citation in a doc links its page and each section it names; headings and bold
  leads carry ids, a closing parenthetical left out so either form lands, and a check draws every
  doc as the site does and finds each section link's id (ids made by GitHub's own slugger, a
  repeated name numbered; a section named by a doc's title is the doc). The glossary page's
  "More" links go to a public doc's section on the site, the rest to GitHub as before. The
  citation pattern, section names and path lookup are in `shared/docs.ts`, one copy for the
  checks, the lint rule and the site. Vite's dev server's empty /docs fixed (it read the watched
  docs folder as an import). Checked in Chrome as an admin, and in a fresh browser as a public
  reader; one review, its seven findings fixed. Found: the `pnpm dev` started on 2026-11-29
  predates the maintainers' docs watcher, so its admin list was from before the rename until
  regenerated by hand. Next: the Reference (step 6).
- **Step 6 done** (2026-12-09): Every class and Every token, made by `pnpm docs:lists` from
  every page's lists, each line citing the page and section whose list holds the name. Every
  name in full (owner, on seeing patterns such as `sf-text-*`): 121 classes, 260 made classes,
  111 tokens. What a made class sets is the token data's, beside its prefix, so a new kind of
  made class can't build without its words (owner approved the words); the list matches the
  served stylesheet both ways, and the stylesheet is byte for byte as before. `pnpm test`
  checks the indexes are as made, each is on one page, and every class and token is listed on a
  Guide page; the glossary lint skips the indexes as it skips the rule lists. One review, its
  findings fixed: a bare page name checked against every Markdown file, as the citation check
  does; one heading reader for both. Found: the `pnpm dev` running since 2026-11-29 can't build
  the docs page (it fails on the docs plugin's module, from before step 5), so /docs on :8788
  shows "This page couldn't load" until it's restarted; checked on a fresh Vite server. Next:
  copy, one page at a time (step 7).
- **Step 7 done** (2026-12-10): every Guide page's copy, one page at a time in reading order, an
  agent each, checked against its entry and the code and committed. Each opens with its subject;
  a page's sections are sized to their points (the owner's steer); bold leads left by the moves
  are headings in readers' words, with no layer names ("Utility classes", "Semantic classes",
  "Context classes"), the layers said in a Cascade layers paragraph for authors; parts for one
  author lead with that author, and Essentials' are in "For theme and component authors"; rules
  said twice are cited at their homes. Themes gains "Writing a theme's CSS" (words), our root
  theme's page "A theme built on ours". The owner decided numbered scales say no direction:
  seven ranges' meanings changed, naming.md has three ways, and Changing the vocabulary's rule
  for a new scale follows (its wording for the owner to confirm). Every point under "Found
  before the copy" and "Found by the moves" settled on its page. What the copy found untrue is
  under "Found by the copy", for the owner one at a time; the rest under "Left after the copy".
  Next: the owner's points, then the reader walks (step 8).
