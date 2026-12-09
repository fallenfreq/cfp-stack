# Plan: the theme system's docs

The spec was one file of 2,063 lines, in `client/src/assets/`, holding the SF spec beside the root
theme's looks and how it's built, the editor's screens, which code file does what, open work and
history. It becomes documentation: reference facts kept as data, with one source each, and prose
as Markdown pages by topic, each saying what kind of content it holds and whom it's for. Checks
keep each kind in its home. Agreed with the owner on 2026-12-04. Deleted when done, as every plan
is.

## What a reader sees

| Today                                                     | After                                                                        |
| --------------------------------------------------------- | ---------------------------------------------------------------------------- |
| One 2,063-line file in `client/src/assets/`               | `docs/theme-system/`: an overview and a page per topic                       |
| The spec beside the root theme's looks and `--sfx-` parts | The spec's pages; the root theme's in `docs/theme-system/root-theme/`        |
| The editor's top bar and tools inside the spec            | `docs/editor`, one page with the app's other docs                            |
| Lists of classes written out by hand, again               | Lists made from the class data (step 2)                                      |
| Nothing says whom a section is for, bar a few             | Each page says whom it's for; a part for one role leads with the role's name |
| Nothing keeps it so                                       | Checks, a rule Claude reads, a Claude hook; types on the meanings (step 2)   |

## How others do it

- **Reference from data.** A fact's name, kind and meaning live once, as data, and the docs'
  tables are made from it: ESLint keeps each rule's description in the rule (`meta.docs`) and
  `eslint-doc-generator --check` fails when a doc is missing or stale; design tokens have a W3C
  community group format (`$value`, `$type`, `$description`) that Style Dictionary builds CSS and
  docs from; MDN's support tables are a JSON dataset with a schema.
- **Prose as Markdown** (docs as code), with front matter saying what a page is, sorted by the
  Diátaxis kinds: reference, explanation, how-to guides, tutorials. Nobody writes explanation in
  JSON.
- **Nothing missed** by a schema that requires the meaning, and a check both ways: every name in
  the data has its entry, every name the docs give exists.

## The kinds of content

Every paragraph is one kind; the test decides, and the kind has one home. A page's front matter
says its kind.

| Kind (`kind:`)                | Test                                                                                                                                                                                                                        | Home                                                                                                       |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Spec** (`spec`)             | Would any theme, component or page have to follow it, whichever root theme is underneath? `sf-` and `sl-` classes, `--sf-*` tokens and channels, layers, and the `--sfx-*` parts the app's own code reads from a root theme | `docs/theme-system/`                                                                                       |
| **Why** (in its page)         | Explains a rule                                                                                                                                                                                                             | A note under the rule, no names or dates (step 3)                                                          |
| **Guide** (in its page)       | Steps or a recipe for one role                                                                                                                                                                                              | Its topic's page, led by the role; a page of its own when it outgrows it (step 4)                          |
| **Root theme** (`root-theme`) | True because our root theme is underneath: its values and looks, and the rules for a theme built on it (the `--sfx-*` parts and bridges only it uses). Another root theme may differ                                        | `docs/theme-system/root-theme/`                                                                            |
| **App** (`app`)               | How the app's screens and tools behave (the top bar, Save, the colour tools)                                                                                                                                                | `docs/editor`                                                                                              |
| **How it's built** (`built`)  | Which file or function does it; how the generator or validator works inside; the `--sfx-*` parts the fixed CSS keeps to itself                                                                                              | `docs/theme-system/how-its-built`; later, code comments                                                    |
| **Open work** (`open-work`)   | Not done: a follow-up, a possible fix, "not yet covered", a part marked "(later)"                                                                                                                                           | `docs/theme-system/todo`, the system's known issues and ideas (`docs/README.md`'s "Open work" row says so) |
| **References** (`references`) | Outside work the system draws on or could learn from                                                                                                                                                                        | `docs/theme-system/references`                                                                             |
| **History**                   | What it was, who decided it and when (`(owner, 2026-11-24)`, "used to")                                                                                                                                                     | Commit messages (taken out in step 3)                                                                      |

Two levels of rules. A site picks its root theme, which is always underneath, and other themes
are built on it. The spec holds for any root theme. The app's fixed CSS (the reset, the `sl-`
layout, element defaults, high contrast) is sent whatever the root theme, and uses some
`--sfx-*` parts, so they fall in three groups by who relies on them:

- **Read by the app's own code from the root theme:** spec, as every root theme must work with
  the app. Today `--sfx-line-width` and `--sfx-line-gap` (high contrast places its focus ring
  outside the line) and `--sfx-ring-alpha` (the default focus outline). A part the theme editor
  comes to use joins them, as every theme must work with the editor, and moves to the spec
  pages then.
- **Kept to itself by the fixed CSS:** how it's built; no theme writes them. Today
  `--sfx-inset-margin`, `--sfx-inset-width` and `--sfx-bleed-width`.
- **Only our root theme's:** the fill, text and colour parts, the line's colour, style and
  strength, and the bridges (`--sfx-surface-color`, `--sfx-depth-*`). A theme built on ours
  follows them (a fill changes through `--sfx-fill-color`, never `background`, or a floating or
  contained box loses it); a theme built on another root never meets them. So the root-theme
  pages are rules too, for themes built on ours, as Bootstrap's own variables are for theming
  Bootstrap and not part of HTML.

Readers (`for:`, a list of `theme`, `component`, `content`, `maintainers`): the three actors
and the system's maintainers, who build the generator, the editor and the validator. "All" in
the table below is all four. Most pages serve several, so pages go by topic, not reader. Content
authors' help stays in the editor; `content` marks the rules their pages follow, for those who
write a page's HTML.

These rows go into `docs/README.md`, "Where things go", so the next change knows where to write;
its "Open work" and "Help for content authors" rows change to match.

## Step 1: move, and the guards

### The pages

In `docs/theme-system/`. Old sections by heading; "minus" is what moves elsewhere. Pages that
don't exist yet are named here without `.md`, as `pnpm test` reads any `.md` name as a citation.

| Page                 | From                                                                                                                                                                                                                                                                                                                           | `for:`                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| `README`             | The opening, Three actors; an index of the pages                                                                                                                                                                                                                                                                               | All                             |
| `vocabulary`         | Vocabulary governance, Naming convention                                                                                                                                                                                                                                                                                       | All                             |
| `cascade-layers`     | Cascade layers, Ties within a layer                                                                                                                                                                                                                                                                                            | Theme, component                |
| `custom-properties`  | Custom property conventions, Theme tokens, Composition slots, Layout channels                                                                                                                                                                                                                                                  | Theme, component                |
| `tokens`             | Tokens, Fill and ink (minus Coloured words, Edges), Colours and alpha (minus the colour tools), When a token belongs                                                                                                                                                                                                           | Theme, component                |
| `classes`            | sf- classes, Bundles (minus Surfaces), Variants, Semantic, Utility                                                                                                                                                                                                                                                             | All                             |
| `element-markers`    | Element markers                                                                                                                                                                                                                                                                                                                | Theme, component                |
| `context-and-states` | Context (minus Bands, Stuck bars, Floating boxes), States                                                                                                                                                                                                                                                                      | All                             |
| `high-contrast`      | High contrast                                                                                                                                                                                                                                                                                                                  | Theme, component                |
| `layout`             | sl- layout subsystem, Layout primitives, Theme contract                                                                                                                                                                                                                                                                        | All                             |
| `side-margins`       | Side margins and full-bleed (minus Not yet covered, and A document in an inset's TipTap paragraph)                                                                                                                                                                                                                             | All                             |
| `scroll-areas`       | Scroll areas and pinned elements (minus Possible fixes)                                                                                                                                                                                                                                                                        | All                             |
| `placing-over`       | Placing a box over another                                                                                                                                                                                                                                                                                                     | All                             |
| `collapse`           | Container-responsive collapse (minus its file list)                                                                                                                                                                                                                                                                            | All                             |
| `themes`             | Themes                                                                                                                                                                                                                                                                                                                         | Theme                           |
| `page-format`        | Editor integration's rules for a page's form: picks as classes, no tool writes a style, Text's looks, the page's own form, Content renders through TipTap, Elements, Space between blocks, Defaults; the colour tools' rules on what a page keeps (`prefer-theme-*` cite them); Corners (minus "A class for one corner waits") | Content, component, maintainers |
| `component-blocks`   | Editor integration's Component blocks bullet; Component blocks, with Writing a component block                                                                                                                                                                                                                                 | Component, maintainers          |
| `validator-rules`    | Validator and linter: its opening paragraph, "Where a rule shows: wherever its problem can happen.", each rule (minus Where a rule shows' editor and "later" parts)                                                                                                                                                            | All                             |
| `root-theme/README`  | Surfaces (whole), Coloured words, Edges, Bands, Stuck bars, Floating boxes                                                                                                                                                                                                                                                     | Theme, maintainers              |
| `root-theme/parts`   | Bridges, Line parts, Fill parts, Text parts                                                                                                                                                                                                                                                                                    | Theme, maintainers              |
| `how-its-built`      | Collapse's files and lists; A document in an inset's TipTap paragraph                                                                                                                                                                                                                                                          | Maintainers                     |
| `references`         | The old references file, whole, and How this differs from other approaches                                                                                                                                                                                                                                                     | Maintainers                     |
| `todo`               | The old to-do, whole, plus Possible fixes, Not yet covered, Corners' "A class for one corner waits", and the IDE linter's and a theme's save (later)                                                                                                                                                                           | Maintainers                     |

Elsewhere: Editor integration's opening paragraph, the editor's screen, tools changing blocks in
place, a copy's edges, selecting whole and Where a rule shows' editor part go to `docs/editor`
(new, one page, `kind: app`); the validator's shape (The shape, "It takes ESLint's shape") to
`validator/README.md`.

A subfolder's README is cited by its full path from the repo's root: a bare `README.md` finds
the root's first.

### How it moves

- **Whole paragraphs, words unchanged.** A paragraph that mixes kinds stays on its topic's page
  and goes on the list below for step 3.
- **Allowed changes:** front matter; page titles; headings one level up where a page starts from
  a `###`; a reference to a section now on another page (`(Line parts)`) in the checked form
  (`(<page>.md, "Line parts")`), so `pnpm test` proves every one lands.
- **Nothing lost:** a throwaway script checks that each paragraph of the old file is in exactly
  one new file, the same apart from the allowed changes.
- **What points at it follows:** the 106 citations of the spec in code, checks and docs (two
  change section too: `seed.ts`'s "Surfaces" and `contrast.spec.ts`'s "Fill and ink" for
  coloured words), the 8 of the to-do (`App.vue`, `ToolbarPanelItem.vue`, three e2e checks, the
  references, the spec, the rule) and the to-do's one of the references; the path in
  `test/validatorRules.test.mjs`, `.claude/rules/theme-system.md`, `README.md`,
  `docs/README.md`'s table, `validator/README.md`, and the 8 memory notes that name the file.
  The to-do's "The spec is too big to read", "Next for the docs" and "A theme doc" are this plan,
  so they go; its examples stay.

### The guards

The spec was pure spec until late September (395 lines in June, after the rewrite that cut it
from 546). Then every change wrote where it already wrote:

| Spec at            | Lines | `(owner, …)` | Source file names | "root theme" | "used to", "was" |
| ------------------ | ----- | ------------ | ----------------- | ------------ | ---------------- |
| 2026-09-25 v2.59.0 | 1,037 | 0            | 0                 | 1            | 0                |
| 2026-11-02         | 1,471 | 0            | 16                | 3            | 0                |
| 2026-11-21 v2.90.0 | 1,709 | 14           | 26                | 4            | 3                |
| 2026-12-04 v2.126  | 2,063 | 52           | 27                | 15           | 12               |

Corrections said in a session (three, 2026-11-28 to -30) lived only in Claude's memory. Now the
repo holds them:

- **Front matter, checked.** Each page has `kind:` and `for:`; `pnpm test` refuses a page in
  `docs/theme-system/`, or `docs/editor`, without them, or with a value not in the tables
  above.
- **The linter reads it.** The commit hook's ESLint reads front matter as a list of links and
  fails it; `languageOptions: { frontmatter: 'yaml' }` on the Markdown block in
  `eslint.config.js` fixes that (tried: the page then passes).
- **Each kind's check.** `pnpm test` counts what a pattern finds, per page and per pattern:
  dates and `(owner` on every page with front matter (history goes to commits whatever the
  kind); source file names (`.ts`, `.vue`) and `--sfx-` on `spec` pages, bar the prefix rule
  that keeps `--sfx-` off authors' pages and the spec's own parts (`--sfx-line-width`,
  `--sfx-line-gap`, `--sfx-ring-alpha`), named in the check. The counts are kept in the check
  and must match: above, it fails; below, it fails asking for the lower number, so a fall can't
  be taken back. Step 3 brings each to 0. A value a theme picked can't be found by pattern: for
  that, the rule and review are the guard.
- **A rule Claude reads.** `.claude/rules/theme-system.md` also covers `docs/theme-system/**`
  and the editor's page, and says: before writing, find the kind and write it in its home.
- **A Claude hook.** After Claude edits a page with front matter, a `PostToolUse` hook in
  `.claude/settings.json` (matcher `Edit|Write`) runs that page's checks and tells Claude what
  broke (exit 2, the message on stderr), while writing, not at the end. The hook gets the edit
  as JSON on stdin, so a small wrapper takes `tool_input.file_path` and hands it to the same
  one-file check the tests use. Edits made through shell commands and citations from other
  files to a renamed heading are still `pnpm test`'s. This changes the 2026-10-06 decision (no
  Claude hook, as the commit hook type-checks): the drift happened while writing.
  `docs/README.md`, "Decisions", says so.

## Step 2a: the class lists from data

Each class's meaning was written twice, in `seed.ts`'s `VOCABULARY` and by hand in 15 lists on
the pages, and the two differed for every class; 15 classes were on no list, and nothing checked
either. Now the meaning is written once, as data, and the lists are made from it. Step 2 goes in
three parts, one at a time: classes (here), tokens (2b), validator rules (2c).

### What a meaning says

Agreed with the owner on 2026-12-04. Neither copy was the source: each meaning was judged against
the system and rewritten where both were wrong (`sf-scrim` "darkens and blurs" in both). The 121
agreed meanings are now in `shared/vocabulary.ts`.

- **Intent, never a look**, by `vocabulary.md`'s test: "If understanding the class requires
  knowing what the theme looks like or what the content is, it does not belong." Not how the CSS
  does it either ("flex", "line-height:1").
- **Each kind answers one question.** Bundle: which step on its scale. Variant: which role.
  Context: the element's situation. State: how a person can use it, or is using it. Element
  marker: what kind of thing HTML lacks, and only what sets it apart from the classes near it.
  Layout: the arrangement, which no theme changes.
- **One sentence, then examples**, which may follow it, never stand in for it.
- **How to wear a class is a rule, not its meaning**: with which classes, on which element, who
  sets it, the variables that adjust it (`--sl-cols`). It goes in the page's text under the list,
  where the page doesn't already say it.
- A look taken out of a meaning is the root theme's, which its rules draw (`seed.ts`'s comments,
  `docs/theme-system/root-theme/parts.md`); none goes onto a spec page.

### What changes

| File                                      | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shared/vocabulary.ts` (new)              | The class list, moved from `seed.ts`: it's the spec's, whichever root theme, and the database calls it global and the maintainers'. Each entry: name, kind, `description` (the meaning, required by its type), `examples` (optional), `pseudo`, `cascadeOrder`. `CLASS_KINDS` moves with it (`as const`) and `ClassKind` is made from it, not typed again; `api/src/domain/types.ts` re-exports both. Comments keep only what's true now and on no page                                                                                                                                                                                                                                                                   |
| `shared/package.json`, `shared/README.md` | Exports `./vocabulary`; the README's file list names it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `package.json`, `README.md`               | The `docs:lists` script; the commands table names it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `docs/README.md`, "Where things go"       | A row: a class's meaning is written in `shared/vocabulary.ts`, and the pages' class lists are made from it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `api/src/domain/seed.ts`                  | Reads the list from `shared`; no meaning goes into the database                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `api/src/schemas/theme.ts`, a migration   | `class_vocabulary.description` goes: nothing reads it, and a copy would go stale. A reader to come (a theme editor) reads `shared/vocabulary.ts`. `addVocabularyEntry` and `listVocabulary` (`classRules.ts`) lose it. With the `migrate` skill; the migration must be a plain `DROP COLUMN`, not a rebuild, as the class junction points at the table (`docs/database.md`, "Migrations")                                                                                                                                                                                                                                                                                                                                 |
| `scripts/docLists.mjs` (new)              | `pnpm docs:lists` writes every list from the data. A list sits between `<!-- begin class list: <names> -->` and `<!-- end class list -->`, as `eslint-doc-generator` marks its rules list; the names say which classes and in what order. It's a `text` block as today: names in a column, each meaning wrapped at 100 characters under its own column. A blank line sits between each marker and the block, as prettier (run on commit and in CI) puts one there                                                                                                                                                                                                                                                         |
| `test/themeDocs.mjs` (`checkPage`)        | A page's lists are checked with its other checks, so `pnpm test` and the Claude hook both catch a stale list or a name not in the data (naming `pnpm docs:lists`). The data is read from the page's own checkout, so an edit in a worktree is checked against its own data                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `test/docLists.test.mjs` (new)            | The one check across pages: each class is in exactly one list                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| The pages                                 | The 15 lists become generated. The 15 missing classes join a list on the page that explains them: `sf` and `sf-avatar` (`element-markers.md`), `sl-bleed` and `sl-inset-line` (`side-margins.md`), `sl-over` (`placing-over.md`), `sl-row` (`layout.md`, "Rows that share columns"), the shapes and fits (`layout.md`, a new list under "A picture's space before it loads"), `sl-squeeze` (`scroll-areas.md`); `collapse.md`'s two-column block becomes one class a line. Rules taken out of meanings go under their list. "Nine structural patterns" loses its count. `classes.md`'s "A block set to `sf-loudness-1` carries maximum visual weight" becomes `sf-loudness-3`, attention not weight, to match its meaning |
| `classes.md`, Variants                    | "Variants are not about visual weight — that is loudness's job." becomes: "A variant names a role, not an amount of attention. Its look may add some emphasis of its own (a role shown in colour can read louder than plain text), which is the theme's call. Loudness is the one way to ask for more or less attention, and it steps up the same way under every variant. So pick a variant for what it means, never to make something louder."                                                                                                                                                                                                                                                                          |
| `context-and-states.md`                   | The `sf-on-*` or `sf-is-*` table moves to the top, above both lists. States are "how a person can use the element, or is using it", in the table and wherever the page defines them (the Context and States openings). The disabled pair's paragraph says what each is for (`sf-on-disabled`: the browser has disabled it; `sf-is-disabled`: out of action here, whatever can still be done with it), and that a disabled element keeps its loudness and variant, the theme showing over them that it's out of action                                                                                                                                                                                                     |
| `todo.md`                                 | `sf-on-current` marks what's on and the highlighted option alike, so a list with both can't tell them apart; whether `sf-icon`, `sf-single-line` and `sf-text-block` (the content's shape, not a kind of thing) are markers. "Current state (resume here)": next, step 2b                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

Not in this part: the utility and semantic classes made from tokens (`sf-radius-3`,
`sf-fg_primary`), which `classes.md` shows as examples. They stay examples: each shows a class's
shape, not every class, and 2b lists the tokens they're made from.

**Checks:** `pnpm typecheck --all` and `pnpm test`; the stylesheet the generator makes is the same
byte for byte before and after (meanings don't reach the CSS, and the move mustn't change a
class's kind or order); the migration applied locally and the vocabulary's rows and the junction's counted before and after.
Live: `pnpm migrate:push:api`, as `docs/database.md`, "Applying a migration on live", says, with the owner's go-ahead.

## Step 2b: the token lists from data

The 110 `--sf-*` tokens are written by hand four times, and the copies differ. `tokens.md`'s
two lists miss `--sf-spacing-2xs`, `--sf-radius-full`, `--sf-width_page` and
`--sf-shadow-opacity`, give opacity nine steps where there are seven, name a font slot 3 that the
root theme never sets (so no class is made for it and the Font tool hides it), and carry root-theme looks in four meanings. `shared/textLooks.ts` types
out the font, size, leading, tracking and alpha steps again; `seed.ts`'s `ROOT_TOKENS` and the
layout checks' test theme (`client/e2e/testTheme.ts`) hold names and kinds with their values, and
only the test theme's names are checked, against the seed. Now the spec's tokens are written once, as data, as the
classes were in 2a. Agreed with the owner on 2026-12-04.

### Not the W3C format

The plan said the list would be written in the W3C design tokens format (2025.10). It can't hold
it: the format requires a `$value` on every token ("An object with a `$value` property is a
token"; one without is a group), and the spec's list is names, kinds and meanings, as the values
are a root theme's. Of our values, 7 can't be written in it: a dimension is px or rem only (the 3
tracking steps are em), and its shadow requires a colour (the 4 shadow shapes have none); the 36
written colours become fractions of 1 (`242` is `0.949…`). The format is for passing a whole theme,
values and all, between tools, so it's a theme's export for a theme editor, parked in `todo.md`.
The data borrows its shape: a range is a group with one meaning, its steps the tokens in it.

### What a meaning says

As 2a's: intent, never a look or the CSS's mechanism; one sentence, then examples; how to use a
token is a rule in the page's text, not its meaning. A range has one meaning for all its steps,
as the page gives it today; a semantic token has its own. That's 39 meanings (14 ranges, 25
semantic tokens), agreed with the owner kind by kind before any code, judged against the system,
neither copy taken as the source. A root-theme look taken out of a meaning already has its home:
the border's colour and strength and the page's surface step in
`docs/theme-system/root-theme/README.md`; the scrim's blur in `seed.ts`'s comments.

The ranges' meanings, agreed with the owner (2026-12-04/05):

| Range                             | Meaning                                                                                                                        |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `--sf-text-*` (xs … 9xl)          | How big text is, from smallest to largest                                                                                      |
| `--sf-leading-*` (none … loose)   | How far apart the lines of a paragraph sit, from tightest to loosest                                                           |
| `--sf-tracking-*` (tight … wide)  | How far apart letters sit, closer or wider than the font's own spacing                                                         |
| `--sf-weight-*` (1 … 4)           | How heavy text is, from lightest to heaviest                                                                                   |
| `--sf-font-*` (1, 2, 3, mono)     | The theme's typefaces: 1 for the page's text, 2 and 3 for the theme to use where it wants, mono for code                       |
| `--sf-spacing-*` (none, 2xs … xl) | How much room sits between and around things, from none to the most                                                            |
| `--sf-radius-*` (0 … 3, full)     | How rounded a box's corners are, from not at all (0) to fully rounded ends (full)                                              |
| `--sf-stroke-*` (1 … 3)           | How thick a line is, from thinnest to thickest                                                                                 |
| `--sf-shadow-*` (sm … xl)         | The shape of a box's shadow, for how far above what's beneath it the box seems, from just above (sm) to well above (xl)        |
| `--sf-blur-*` (sm, md)            | How much a box blurs what's behind it, from a little to more                                                                   |
| `--sf-primary-*` (1 … 9)          | The brand colour's shades, from lightest (1) to darkest (9)                                                                    |
| `--sf-surface-*` (0 … 9)          | The neutral shades surfaces and lines are drawn from, from the end furthest from the text colour (0) to the end nearest it (9) |
| `--sf-alpha-*` (1 … 9)            | How strongly one colour shows, from faint (1) to nearly solid (9), so a tint or a faint line can be drawn in it                |
| `--sf-opacity-*` (1 … 7)          | How see-through a whole element is, its words and pictures included, from barely there (1) to nearly solid (7)                 |

The stroke steps' and the scrim's uses in the root theme stay as `seed.ts`'s comments.

The semantic tokens' meanings, agreed with the owner (2026-12-05):

| Token                 | Meaning                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| `--sf-fg_primary`     | The colour words are drawn in, unless something says otherwise                                     |
| `--sf-fg_inverted`    | The colour of words on a fill in the text colour, such as a loud plain button                      |
| `--sf-surface_page`   | The page's own surface, which everything not raised above it sits on                               |
| `--sf-border_color`   | The colour of lines that only separate things, such as dividers, a card's edge and a table's lines |
| `--sf-border_alpha`   | How strongly those separating lines show                                                           |
| `--sf-shadow`         | The colour shadows are drawn in                                                                    |
| `--sf-shadow-opacity` | How strongly shadows show                                                                          |

`fg_inverted` is for a fill in the text colour, which flips with the mode; a colour's fill has
its own `fg_on_*`, the same in both. A colour's words on the page or a tint are the root theme's
mix of the colour and the text colour, no setting.

The colour roles, a pattern for each of `primary`, `danger`, `warning`, `success` and `info`
(the role's own meaning is its `sf-variant-*` class's, not repeated):

| Token               | Meaning                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `--sf-<role>`       | The <role> colour as a fill: what a box in it is painted with, such as a loud button, a tint or an avatar            |
| `--sf-<role>_ink`   | The <role> colour's lines and marks on the page, such as the line round a block or field, a tick and a coloured icon |
| `--sf-fg_on_<role>` | The colour of words on a solid <role> fill                                                                           |

"A step of the brand scale" leaves the brand's fill (the root theme's choice). Why an ink differs
from its fill (3:1 on the page) stays in `tokens.md`'s text under the list.

The page's:

| Token               | Meaning                                                                 |
| ------------------- | ----------------------------------------------------------------------- |
| `--sf-spacing_page` | The room between the screen's edges and the page's content              |
| `--sf-width_page`   | The widest the page's content gets                                      |
| `--sf-icon_scale`   | How big an icon is, as a multiple of the size of the words it sits with |

The app also putting the page margin round its header and footer is the editor's (`docs/editor.md`).
Their rules (lengths, not percentages; past the width the content centres; an icon takes its
words' room) stay on `side-margins.md` and `element-markers.md`.

### Which classes a setting makes

The generator makes classes from the root theme's settings (`--sf-radius-3` gives `sf-radius-3`;
`--sf-primary-5` gives `sf-bg-primary-5`, `sf-color-primary-5`, `sf-border-primary-5` and
`sf-shadow-color-primary-5`), but which ones it guesses from each name's start, and nothing
written says so or that line thickness and blur make none. Agreed with the owner on 2026-12-05:
which classes a setting makes is spec (every root theme's settings make the same ones, and
component and content authors use them), so each range and semantic token names its class
families in `shared/tokens.ts`, from a closed set:

| Family           | Classes, for a setting named `--sf-X`                                                                                                        | Made from today                                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| A CSS property   | `sf-X`, setting the property the setting names (`font-size` for text, `border-radius` for radius, …)                                         | text, leading, tracking, weight, font, radius, opacity |
| Room             | `sf-gap-<step>`, `sf-padding-<step>`, setting the layouts' channels                                                                          | spacing                                                |
| Shadow           | `sf-X`, the shape with the shadow colour                                                                                                     | shadow                                                 |
| Colour           | `sf-bg-X`, `sf-color-X`, `sf-border-X`, `sf-shadow-color-X`                                                                                  | every colour                                           |
| See-through step | `sf-bg-alpha-<step>`, `sf-color-alpha-<step>`, `sf-border-alpha-<step>`, `sf-shadow-alpha-<step>`                                            | alpha                                                  |
| Theme colour     | `sf-X`, setting the property the setting names: the words' colour (`color`, the `fg_` ones) or the border's (`border-color`, `border_color`) | `fg_primary`, `fg_inverted`, `fg_on_*`, `border_color` |

None: stroke, blur and the single values (`spacing_page`, `width_page`, `icon_scale`,
`border_alpha`, `shadow-opacity`). A colour with its own strength names it (`border_color`'s is
`border_alpha`), in place of the generator and the colour tools' swatches finding it by the `_color` to `_alpha` name. Which
property a class sets is spec, as `classes.md` shows (`sf-text-xl` sets `font-size`), so the
data names it; the generator no longer tests a name's start for it. How each family's CSS is
written, and the stylesheet's order and sections, are the generator's (how it's built), and stay:
each section in its fixed order (Typography: fonts, weights, sizes, leading, tracking; then
corners, room, shadows, opacity; the colours grouped as today), its settings now found by their
families in the spec, in the database's name order within a section. A token list shows a setting's classes under it
(`classes: sf-radius-*`), made from the same data.

### What changes

| File                                                        | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shared/tokens.ts` (new)                                    | The spec's tokens. `TOKEN_KINDS` moves here from `api/src/domain/types.ts` (`as const`, `TokenKind` made from it; `types.ts` re-exports both). The ranges: each its kind, its steps and its meaning (`description`, required by its type). The semantic tokens: each its name, kind and meaning. Each list is `as const satisfies` its type, never annotated, which would widen the names to `string`. `TokenName` is made from both, a range's names from its own steps (a distributive conditional type: `--sf-text-1` isn't a name), with a type test saying so                                   |
| `shared/package.json`, `shared/README.md`                   | Exports `./tokens`; the README's file list names it. `textLooks.ts` is the first file to import another (`./tokens.ts`), so `api/tsconfig.base.json` gets `rewriteRelativeImportExtensions`, as the README says, and its "None of its files imports another yet" line goes                                                                                                                                                                                                                                                                                                                           |
| `docs/README.md`, "Where things go"                         | The 2a row covers tokens too: a token's meaning is written in `shared/tokens.ts`, and the pages' token lists are made from it                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `api/src/domain/seed.ts`                                    | The root theme's values are typed one per `TokenName` (`Record`), so a token missing or not in the spec fails `pnpm typecheck`; the dark and pink themes' are `Partial` of it. No value carries a kind. The values don't change, but for one new one: font 3 points at font 1 (`var(--sf-font-1)`), as `--sf-primary` points at a step, so the Font tool offers it and a theme can give it a typeface of its own. Font 1 is the page's text, 2 and 3 a theme's to use where it wants (owner, 2026-12-04). Comments keep only what's true now and on no page                                          |
| `api/src/domain/generateCss.ts`                             | `classifyTokens`'s name tests go: each setting's class families, the property each sets and its colour's strength come from `shared/tokens.ts`, as "Which classes a setting makes" says; the sections, their order and the families' CSS are as before, and so is the stylesheet, byte for byte but for font 3                                                                                                                                                                                                                                                                                       |
| `client/src/utils/editor/colorPalette.ts`                   | `swatchColor` takes a colour's strength from the spec (`border_color`'s is `border_alpha`), as the generator does, so a swatch and its class can't disagree                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `api/src/domain/seedVersion.ts`                             | `SEED_VERSION` goes up: the seed's data changes (font 3)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `api/src/domain/themeTokens.ts`                             | `setToken` takes a token's kind from `shared/tokens.ts` by its name and refuses a name the spec hasn't, in place of the name pattern and the kind passed in, so the `kind` column is only ever the spec's. Its name stays a `string`, checked as it runs, so callers need no cast. Its callers are the seed and the layout checks' setup                                                                                                                                                                                                                                                             |
| `client/e2e/testTheme.ts`, `globalSetup.ts`                 | The test theme's values are typed as some `TokenName`s (`Partial`), with no kinds. `globalSetup.ts`'s check that the seed has each name goes: its purpose, a renamed token failing loudly, is `setToken`'s refusal now, and the type catches it sooner                                                                                                                                                                                                                                                                                                                                               |
| `shared/textLooks.ts`                                       | `FONTS`, `SIZES`, `LEADINGS`, `TRACKINGS` and `ALPHAS` are the ranges' steps, not typed again; `Size` and `Leading` stay as they're made                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `test/themeDocs.mjs`, `scripts/docLists.mjs`                | A token list sits between `<!-- begin token list: <names> -->` and `<!-- end token list -->` (a range named `--sf-text-*`), made and checked as the class lists are: a name column, the meaning wrapped beside it, then the range's steps (`steps:`) and the classes it makes (`classes:`) on lines of their own, as examples are (`e.g.`). `loadClasses` becomes `loadSpec(root)`, giving the spec's data as one object (`{ classes, tokens }`, 2c's rules joining it), which `checkPage` and `classLists`' callers take whole, from the page's own checkout. The script's messages name both files |
| `.claude/hooks/checkDocPage.mjs`, `test/themeDocs.test.mjs` | Call `loadSpec` and pass its object, so the hook checks token lists as it writes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `README.md`                                                 | The `docs:lists` row: the class and token lists, from `shared/vocabulary.ts` and `shared/tokens.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `test/docLists.test.mjs`                                    | Each range and semantic token is in exactly one list, as each class is                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `tokens.md`                                                 | Its two lists become generated, the four missing tokens join them (`--sf-shadow-opacity` with the semantic tokens), and the root-theme looks go                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `todo.md`                                                   | A theme's W3C format export, with the measured misfits above. `--sf-shadow-opacity` is one value named like a range step; the naming rule makes it `--sf-shadow_alpha`, a rename of its own, which ends the shadow tool's skipping it as no shadow shape (`client/src/config/editor/layoutTokens.ts`); the generator's skip goes in 2b, as the spec gives it no classes. The editor's tools (colours, fonts, corners, shadows, room) find a range's steps by its name's start in the theme's values; they could read the spec's ranges. "Current state (resume here)": next, step 2c                 |

**Checks:** `pnpm typecheck --all` and `pnpm test`; the stylesheet the generator makes is the same
byte for byte before and after but for font 3's token and its class `sf-font-3` (no other value
changes, and the tokens' order comes from the database's by name); the seed run locally and the
theme tokens' rows, kinds included, the same before and after but for font 3's. The Font tool
offers font 3. No migration. The seed's data changes (font 3), so `SEED_VERSION` goes up and `pnpm seed:local` runs. Live: after the push deploys, `pnpm seed:live` replaces the live design with the new seed, with the owner's go-ahead.

## Step 2c: the validator's rules from their code

`validator-rules.md` lists 30 rules by hand; 19 are built. Each built rule's description is
written there and nowhere in its code, and the other 11 are planned: their requirement is
already a rule on its topic page, and only the check is missing, which is open work
(`docs/README.md`'s kinds), not spec. A reader of the spec page would expect a warning that
never comes. Agreed with the owner on 2026-12-05, after a review of a first idea (all 30 as one
data list, built or not) found no linter documents unbuilt rules, and every one keeps a rule's
description with the rule: ESLint's `meta.docs.description`, markdownlint's `description`.

- **The 11 planned rules leave the spec page** for `todo.md`, "The validator and linter", each
  with its name, what it would flag and the section it cites. The page lists the 19 built ones.
- **A built rule carries its description** in its code, required by `Rule`'s type, as it
  carries its name and type. The page's lists are made from the rules, so a rule can't be
  built undescribed, or listed unbuilt.
- **A rule list keeps today's look**: a bullet with the name as a bold lead, "(a suggestion)"
  from the rule's type, then the description. Citations and `sectionNames` read bold leads, which
  2a's `text` block would hide.
- **Not in this step**: a typed field for what a rule reads (its type, `ElementRule` or
  `CssRule`, says it) or whose CSS (five answers, not four: a theme's rules, any CSS, any CSS on
  a box that can hold blocks, a block's own style and its text's, a component's styles). The
  description says where in words. Making the editor's hand-typed run lists (`pageRules.ts`)
  from a "whose" field is its own change, parked in `todo.md`.

### What a description says

Proposed, and settled with the owner group by group (elements, then CSS) as 2a's meanings were:

- **What it flags, and where the rule holds**, in plain terms; the usual way instead where
  there is one. Where: whose CSS (any CSS; a box that can hold blocks; a block's own style and
  its text's), or for a rule reading elements only where narrower than a page's blocks
  ("straight in a component block"). Never who checks it today: the editor's page says what it
  checks, `todo.md` what's to come. What it flags may be one long sentence with its list
  (`no-content-sized-box`'s kinds of box); anything beyond that is extra and goes.
- **No message quoted**: the editor's message is the app's wording (`no-duplicate-id`'s "two
  blocks share the id …").
- **The section that gives the reason**, cited; the reason itself is written there, once. Where
  that section doesn't give it yet, it moves there first, so nothing true is lost; anything not
  spec goes to its kind's home (the editor's behaviour to `docs/editor.md`, the root theme's
  numbers to `root-theme/`). The owner sees each description with what left it; where a moved
  part lands is the best fit now, and step 3 may improve it. Found by the plan review: `no-bleeding-center`,
  `prefer-center-around-video` (no section cited), `no-duplicate-id` (none cited),
  `no-over-with-placement`, `no-over-in-component`, `no-container-units`,
  `require-channel-fallback`, `no-collapse-straight-in-columns` (the inset's 48px and "bands
  holding Columns are common"), `valid-heading-class` (the line Enter makes; "one prominence");
  the pass checks all 19.
- **What's checked stays**, even when it reads like a reason: `no-collapse-straight-in-columns`
  leaving an inset out. The exception stays, its explanation goes to the reason's home.
- **Nothing a description can't own**: the sentence the three `prefer-theme-*` rules share goes
  once under the CSS list; the two file names (`ownValue.ts`, `textLooks.ts`) go to code
  comments, and the page's `files` count falls to 0.

### The agreed descriptions

Agreed with the owner on 2026-12-05, both groups. Each is the rule's `description`, exactly;
the bullet's name and "(a suggestion)" come from the rule. "new:" marks a section the build adds, so the plan's
citation check passes before it exists; the description leaves it out.

Elements:

- `no-duplicate-id`: Two or more elements with the same id, matched exactly (`Intro` and `intro` differ) (page-format.md, new: "An id is one block's").
- `one-arrangement-per-box`: A box with two or more classes that arrange what's inside it, a component block's own classes included (layout.md, "Layout primitives", "One arrangement per box").
- `no-bleeding-center`: `sl-center` and `sl-bleed` on one box, a Centre block included (side-margins.md, new: "A centred column doesn't bleed").
- `no-collapse-straight-in-columns`: A layout that collapses, straight in a column of a split, Columns or a grid; one straight in an inset isn't flagged (collapse.md, "Which box is the container").
- `no-over-with-placement`: `sl-over` with `sl-pin-*`, `sl-bleed`, `sl-center` or `sl-row` on one box (placing-over.md).
- `no-over-in-component`: `sl-over` straight in a component block (placing-over.md).
- `require-picture-size`: A picture with no size of its own: no width and height in its HTML, no shape with a fill, and not the only block of a frame with both (layout.md, "Layout primitives", "A picture's space before it loads").
- `valid-heading-class`: An `sf-heading-*` class on an element that isn't a heading (h1–h6), or two on one heading (vocabulary.md, "Vocabulary governance"; classes.md, "Headings").
- `prefer-center-around-video`: `sl-center` on a video (page-format.md, "Defaults the author can override").
- `prefer-overlay-on-over`: `sl-over` without `sf-is-overlay` (placing-over.md).
- `max-hide-show-run`: 100 or more blocks one after another in one box, each hiding or showing by width (collapse.md, "A hidden block leaves nothing behind").

CSS:

- `no-container-units`: In any CSS: a container unit (`cqw`, `cqh`, `cqi`, `cqb`, `cqmin`, `cqmax`) (collapse.md, new: "Container units").
- `require-channel-fallback`: In any CSS: `var(--sf-gap)` or `var(--sf-padding)` with no fallback as part of a larger value, such as `calc(var(--sf-padding) + 1rem)`; on its own, `var(--sf-padding)` is fine (custom-properties.md, "Layout channels").
- `no-width-container`: In any CSS: making a box a container, which its children can query (`container-type` or `container` set to `size` or `inline-size`), or `contain: size`, `inline-size` or `strict`, which also stop a box growing to fit its content (component-blocks.md, "Avoid containers of your own").
- `no-overflow-hidden`: On a box that can hold blocks: `overflow: hidden` (component-blocks.md, "Prefer overflow: clip to overflow: hidden").
- `no-content-sized-box`: On a box that can hold blocks: CSS that sizes the blocks inside by their content: a flex row; a box as wide as its content (an inline or table display, a float, or `position: absolute` or `fixed`) with no width set; a width of `fit-content`, `max-content` or `min-content`; items aligned instead of stretched; or grid columns sized by their content (collapse.md, "Nothing sized by its content is a container").
- `prefer-theme-color`: In a block's own style or its text's: a fixed colour, such as a hex, `red`, or `rgb()` with no variable in it; `transparent` and `currentColor` aren't flagged (page-format.md, "Theme values, or a value of its own").
- `prefer-theme-radius`: In a block's own style or its text's: a corner size other than 0 (page-format.md, "Theme values, or a value of its own").
- `prefer-theme-text`: In a block's own style or its text's: a font, text size, line height or letter spacing of its own, or the `font` shorthand; a size in `em` is flagged too (page-format.md, "Theme values, or a value of its own").

Under the CSS list: "None of the `prefer-theme-*` rules flags a value that uses a variable, as it
may be the theme's, or a word every property takes, such as `inherit`."

What moves, each reason written where its description cites it (not there yet):

| Page                                    | Gains                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `page-format.md`                        | A new bold lead, **An id is one block's.**: a link to an id (`#intro`) goes to the first element that has it. The video bullet ("Defaults the author can override") gains: a video is centred by an `sl-center` around it, with `max-width: none` in its own style; `sl-center` on the video lays out the same, but isn't the usual way                                                          |
| `side-margins.md`, Rules                | **A centred column doesn't bleed.** A reading column that spans edge to edge has no clear meaning. For a band holding a centred column, set a box to bleed and put the column in it                                                                                                                                                                                                              |
| `collapse.md`                           | After "Straight in an inset … stacks late by their width": that's late by only two margins, and Columns in a band are common, so it's allowed. A new bold lead, **Container units** (`cqw`, `cqi`): they measure the nearest width container, which the system places, so what they measure changes with where the block sits                                                                    |
| `root-theme/`, by the page margin       | The inset's worked example: 48px late with the root theme's 24px page margin                                                                                                                                                                                                                                                                                                                     |
| `placing-over.md`                       | `sl-pin-*`, `sl-bleed`, `sl-center` and `sl-row` place a box too, so with `sl-over` one loses: put that class on a box around or inside it. The component-block line gains its reason: the block keeps its blocks in a box of its own or lets them step aside to one further out, so a placed box sits on the wrong box. "It wears `sf-is-overlay`" gains "so the theme can draw it as floating" |
| `classes.md`, under the heading list    | A heading wears one: it has one prominence                                                                                                                                                                                                                                                                                                                                                       |
| `docs/editor.md`                        | **Enter keeps a block's classes.** The line it makes wears the classes of the block it splits, not its id, so the line after a heading with an `sf-heading-*` class gets it too (true today: `class` keeps on split, `allowAttributesExtension.ts`)                                                                                                                                              |
| `custom-properties.md`, Layout channels | A channel as part of a larger value needs a fallback: unset, the whole value is dropped, not just its part. As the whole value, unset means no spacing, what a reader with no default means                                                                                                                                                                                                      |

### What changes

| File                                                 | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `validator/core.ts`                                  | `Rule` gains `description: string`, required, beside `name` and `type`; `name`'s comment says the page's list is made from the rules                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `validator/test/types.ts`                            | `base` gains a description, and a refused case: a rule without one                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `validator/rules/*.ts`                               | Each of the 19 gains its agreed description; `preferTheme*` and `ownValue.ts` get the file-naming lines as comments                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `test/themeDocs.mjs`, `scripts/docLists.mjs`         | `loadSpec(root)` adds `rules`, each file in `validator/rules/` imported from the page's own checkout, its one exported rule taken. A `rule` list (`<!-- begin rule list: <names> -->`) is made as bullets: the name in code marks as a bold lead, "(a suggestion)" for a suggestion, a colon, the description, each bullet one line, never wrapped: a wrapped line starting `+ ` or `- ` is a new list to prettier (`+ 1rem` became a nested `- 1rem`), as eslint-doc-generator writes a rule on one line; a name not built fails as `a rule list names x, which validator/rules/ hasn't`. Comments and messages name the rules too |
| `test/docLists.test.mjs`                             | Each built rule is on exactly one rule list, as each class and token is; a test of the bullet's shape, which also runs a made list through prettier's `format` with the repo's config and fails on any change                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `.claude/hooks/checkDocPage.mjs`                     | The rules need the checkout's packages, which a worktree may lack, and a hook that throws is silent (exit 1). A rule that can't load is a problem it reports (exit 2): "validator/rules/ can't load: run pnpm install in this checkout"                                                                                                                                                                                                                                                                                                                                                                                             |
| `test/validatorRules.test.mjs`                       | Keeps one rule per file and unique names; its "an entry in the spec" check goes, as the list check holds it both ways, and its title and comment with it                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `test/themeDocs.mjs` (`COUNTS`)                      | `validator-rules.md`'s `files: 2` goes, as both file names leave the page                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `client/src/editor/pageRules.ts`                     | The opening comment's 68 KB re-measured with the descriptions in the chunk                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `validator-rules.md`                                 | Two generated lists (elements, CSS) between their markers; the component-code group and the opening's "(later)" go; the opening says what the page lists. The CSS group's lead loses its three "whose" answers (each description says where), and the elements group's its "components in files" (the IDE linter's, later). The shared `prefer-theme-*` sentence under the CSS list. Reasons moved to their sections where they lack them                                                                                                                                                                                           |
| `layout.md`                                          | "(not built; see validator-rules.md)" points to `todo.md`, "The validator and linter"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `todo.md`                                            | The 11 planned rules under "The validator and linter", which says candidates go there; the "whose" field and making the editor's run lists from it. A citation's link lands on the page's top, not its section: bold leads get no anchor where the docs are read (GitHub, the IDE), so a reader hunts for the why and comes back; a link to the exact section (an anchor per cited section) is its own change. `no-width-container` flags a named width container, which component-blocks.md, "Avoid containers of your own", allows when needed. "Current state (resume here)": next, step 3                                       |
| `docs/README.md`, `README.md`, `validator/README.md` | The "Where things go" row and the `docs:lists` row name the rules' descriptions in their code; the validator's README says a rule carries its description, and its "the rule's entry … names the section" and the root test's "its entry in the spec" lines are made true                                                                                                                                                                                                                                                                                                                                                           |

The descriptions ride in the editor's rules chunk, a few KB, as ESLint's ride in its rules.
Loading the rules for the docs takes 63 ms (measured), and needs the checkout's packages
installed (the hook's row says what happens without them).

For the build:

- Each description is one string, a template literal, so the citation check reads it whole and
  prettier never swaps its quotes (escaping a `"` hides a cited section from the check).
- A description citing a page in a subfolder (`docs/theme-system/root-theme/parts.md`) cites it from the repo's
  root, as the citation check reads it from `validator/rules/` too.
- Accepted limits: which list (elements or CSS) a rule is on is hand-typed in its markers, and
  the check holds only that it's on exactly one, as 2a's class lists; `ElementRule` and
  `CssRule` can't be told apart as it runs. Editing a description doesn't fire the page hook,
  only `pnpm test`, as with `shared/vocabulary.ts` and `shared/tokens.ts`.

**Checks:** `pnpm typecheck --all` and `pnpm test`; the page's citations of a rule's name still
resolve; the editor's warnings unchanged (their messages aren't touched). No seed, migration or
live step beyond the push.

## Later, one at a time

Each its own session and sign-off:

2. **Reference from data, the rest.** 2b and 2c: above.
3. **Clean each page**: "Step 3", below.
4. **The `--sfx-` parts from data**, as 2a to 2c: each part once, with what it says, who sets
   and reads it, and its group (spec, root theme, the fixed CSS's own); each page's table made
   from it by group, and the guard's allowed parts and the reset's registered lists too. A part
   the theme editor comes to use changes its group, not its page (as Node's stability index and
   API Extractor's release tags: one entry, a status on it). With it, the layer order: typed out
   in three places today (the generator's header, the app's `main.css`, `cascade-layers.md`),
   nothing checking they agree. One list; the header and the page's line made from it; a check
   that `main.css`'s copy matches, as plain CSS can't import it. With it too, the layout sizes
   an author sets (`--sl-measure`, `--sl-min`, `--sl-cols`, `--sl-aspect`, `--sl-cover-min`):
   each once, with its meaning and default; the layout rules' defaults and `layout.md`'s list
   made from it (the list had drifted: three of five named, one default).
5. **How the pages group things, with fresh eyes.** The owner's sense (2026-12-05) that pages may
   mix concepts or group them in a way that doesn't make the most sense to a reader. Once the
   pages are clean: read them as each reader would, and regroup where a reader would look
   elsewhere.
6. **Guides per role** where a page's role parts outgrow it (component authors' first: Writing a
   component block).
7. **Examples: how they're stored, tested and used**, before step 3's examples pass. The side
   margins example and its check (`test/docExamples.test.mjs`) stand until then. To settle: one
   copy for the docs and the tests, or two (Storybook's stories and Rust's doctests are one,
   ESLint keeps its docs' examples apart from its rule tests and checks both), as the docs'
   examples, the layout test cases (`/editor?seed=tests`) and the validator's rule tests each
   hold HTML today; where an example is required, so a case can't be missed (each validator rule
   with one example that breaks it and one that doesn't? each layout class a test case?); class
   names in an example checked against the class data, which the check misses today; and the
   to-do's "For the docs" examples, which aren't checked.

## Step 3: clean each page

Three passes, each over every page, so a page is read for one question at a time and the same
question gets the same answer everywhere (owner, 2026-12-05).

**How a pass runs** (owner, 2026-12-05). The session is the manager and an agent does each page,
one page at a time, since pages share files (the root theme's page, `how-its-built.md`, the
guard's counts in `test/themeDocs.mjs`). The agent reads this step, `docs/README.md`'s kinds
table, `.claude/rules/theme-system.md` and the page; makes the changes; runs `pnpm test`; and
returns its today/after table and anything unexpected, without committing. The manager checks the
diff against the pass's rules and the code it describes, then commits the page and records it
under Progress. The owner sees only the unexpected:

- a claim found untrue, or a fact the agent couldn't check;
- content with no clear home, or a move to a page outside the theme docs;
- a change to what a rule means, or a section renamed that code cites;
- a judgement the pass's rules don't settle.

Everything else is reported in a line a page. Pushing still waits for the owner's go-ahead. The
clear-words pass starts with one list of terms across all pages (each word, the CSS or UI name
that replaces it, and its glossary term: "A glossary", below), which the owner approves as new
vocabulary; agents then apply it page by page.

1. **Clean**: "A clean page", below. Words change only where a clean rule needs them to.
2. **Clear words**: each sentence read as a newcomer would, and rewritten where it trips them.
   Where CSS or UI already has a name for a thing (a container, a container query), the page uses
   it, defined once in the glossary and linked from each section ("A glossary", below); a word
   of our own only where none exists. Plain words don't mean made-up ones (owner, 2026-12-05). The new paragraphs shown as they'll read.
3. **Examples**: an example under a rule the words alone don't make clear, after the examples
   session ("Later, one at a time") settles how they're stored, tested and used.

The first six pages (custom properties, classes, page format, layout, collapse, side margins)
were done before the passes were split: collapse and side margins have had clear words, and side
margins has its first example. Each takes the passes it hasn't had.

### The clear-words agent's brief

The manager starts one agent a page, in the order of `docs/theme-system/README.md`, "The pages",
then `docs/editor.md`, with this brief (the page's path filled in), and checks and commits each:

> Do the clear-words pass on one page, `<page>`; don't commit. Read (Read tool): this plan's
> "Step 3: clean each page", "A clean page", "A glossary", "The terms (approved by the owner)";
> `docs/README.md`, "The theme system's docs" and "The glossary"; `.claude/rules/theme-system.md`;
> `shared/glossary.ts`; the page. Then:
>
> 1. Apply the approved terms where the old word has that meaning.
> 2. Read each sentence as a newcomer would (a page builder reading class names in the Attributes
>    panel or code view, up to a theme author) and rewrite only where it trips them: CSS's or UI's
>    name where one exists, British English, every true fact kept, no rule's meaning changed, the
>    page's kind rules kept.
> 3. In each section a reader can be sent to (a heading's, or a paragraph or list item with a bold
>    lead), link the first use in running text of each glossary term used in its meaning, to its
>    entry, by its path from the page (one folder up from `docs/theme-system/`, two from
>    `root-theme/`); not in headings, bold leads, code or the lists
>    made from data. The sentence reads clearly without the link.
> 4. Add the page to `GLOSSARY_LINKED` in `eslint.config.js` and make
>    `pnpm exec eslint --flag v10_config_lookup_from_file <page>` pass: rephrase a use not in the
>    glossary's meaning, or fix a term's forms or `checked` in `shared/glossary.ts`; never skip.
>    The lint skips citations.
> 5. An approved term reaches the class, token, glossary and validator data too (their
>    descriptions and examples): make it there, then `pnpm docs:lists` (`eval "$(fnm env)"`
>    first).
> 6. Prettier on what changed (wrap prose at 100 yourself; no line you touched passes 100),
>    `pnpm test` and the eslint command pass. A renamed heading or bold lead's citations follow
>    (search the whole repo, code comments included).
>
> A claim on a spec page that is only true of our root theme (a default it sets, what one of its
> classes does) is a claim found untrue for the spec: report it, and where a theme-neutral wording
> keeps the spec's fact, use it and check the root theme's pages already hold the rest. A claim
> you can't match to the code or data, report rather than reword. Never change a check or lint
> rule; report what it blocks.
>
> Return a few plain lines on what changed, and apart: an untrue claim or one not checked, content
> with no clear home, a change to a rule's meaning, a judgement the rules don't settle, a glossary
> term changed and why.

### A clean page

- **Opens with what it covers**, and goes in an order a reader can follow.
- **One kind per paragraph**, in its home (the kinds table); a mixed paragraph is split and each
  part goes home. A part for one role leads with the role's name, and holds only that role's.
- **`--sfx-` parts by group**: the three the app reads on the spec pages; the root theme's in
  `root-theme/`; the fixed CSS's own in `how-its-built`.
- **A reason is a note under its rule**, with no names or dates.
- **No history**: no dates, `(owner, …)`, "used to" or "was".
- **No code names on a spec page**: which file does it is `how-its-built`'s or a code comment's.
- **Stands alone**: no "above" or "below" leaning on text now elsewhere; another page's section
  cited in the checked form.
- **True**: counts and lists match what they describe.
- **Nothing true dropped**: what leaves lands somewhere, and what cites it follows.
- **The guard's counts** (`test/themeDocs.mjs`) lowered to what the page now has.

### A glossary (agreed)

One glossary for the docs folder, listing every word a reader of the docs might not know,
whatever part of the system it comes from. A word is used on many pages, and an explanation on
each would be copies that drift. Agreed with the owner after review findings 1, 4 and 5, which
first fitted the glossary to the pages; the terms are data instead, as Kubernetes keeps its
glossary and as the class and token meanings are kept here.

- **Each term is typed data**, beside the class and token data: its name; the word forms the lint
  rule looks for ("container", "containers"); its plain definition, written once, or taken from
  the class or token data where the meaning is kept there (alpha's from the token data), never
  copied; its kind (spec, root theme, editor, or a CSS or UI word); where to read more, if anywhere (the section with its rules, as a checked plain-text citation, or MDN
  or Material); and whether lint checks it.
- **Its reader** (review finding 6, agreed with the owner): everyone who uses the docs, from a
  page builder who sees class names in the Attributes panel or the code view to a theme author,
  so neither too high level nor too low. A definition opens with one sentence anyone can follow
  (what the thing does, in everyday words), then what someone working with it needs to know
  exactly, then the CSS or UI name to look it up by, as MDN's glossary and Kubernetes' short
  descriptions do. Examples are things everyone has seen (a card, a button). `docs/README.md`'s readers line follows:
  `content` is for page builders who set classes in the Attributes panel or read the code view,
  and those who write a page's HTML; help using the editor stays in the editor.
- **The glossary page is made from the data** by the step that makes the class lists, grouped by
  kind, as a W3C index puts its own terms apart from those it borrows. Each entry is a heading
  the generator names from the term, so links to it don't break.
- **Links**: a word's first use in each section a reader can be sent to (a heading's, or a
  paragraph with a bold lead, as citations land on both) links to its glossary entry; once a
  section, not every use. The reader gets the plain definition in one click and the rules from
  there. The sentence still reads clearly without the link; the glossary isn't a way to keep
  jargon. Readers are sent straight to sections (the validator's rules, citations), so a link
  only at a page's top would be missed.
- **Link form**: Markdown links to the term's entry (`[depth](…#depth)`), checked by
  remark-validate-links, the remark project's checker for Markdown kept in a repo, the part after
  `#` included; no checking code of our own. Plain-text citations stay the way pages and code cite
  a section (`docs/README.md`, "Citing a doc"), as a code comment can't hold a link;
  `docs/README.md` gains a line saying links are for glossary words, and a row for the glossary.
  A docs site builder (tooltips, a generated glossary) was weighed and not taken: the docs are
  read on GitHub, in the editor and by agents, never as a site.
- **A lint rule checks it** (ESLint's Markdown plugin, which reads the Markdown's structure): in
  each section, the first use of a term's forms links to its entry, skipping code, headings and
  the lists made from data. Only terms marked checked: those with one meaning in the docs. An
  everyday word that keeps other meanings (fill, text, surface, step) is linked by the pass and
  its review. No script wraps words: it can't tell which meaning a word has. Linking every use
  (overlinking, style guides say) and wrapping words automatically were weighed and not taken.
- **Unused terms** (review finding 3, agreed): a term no page links to is flagged, once every
  doc is linked: a test added at the pass's end, as till then most terms have no link.
- **Built**: the terms in `shared/glossary.ts`, `docs/glossary.md` made from them by
  `pnpm docs:lists`, the link checker and the lint rule (`lint/glossaryLinks.mjs`) with its cases,
  and `docs/README.md`, "The glossary"; the site shows it too, at `/glossary`, from the same
  data (owner). The rule applies to the pages in `GLOSSARY_LINKED`
  (`eslint.config.js`), empty till the pass: on each page, an agent links its glossary words,
  adds the page there, and makes `pnpm exec eslint` pass on it. A term's definition or forms
  change in the data as the pass finds them wanting, never on the page.

Two entries as they'd read (review finding 7, agreed):

> **Compound selector**: the part of a theme's rule that picks out an element having all of
> several things at once, such as "a card that is also featured". It's more specific than a rule
> for a card, or for anything featured, so where they disagree it wins. CSS writes it
> `.sf-depth-1.sf-variant-featured`.

> **Alpha** (from the token data): How strongly one colour shows, from faint (1) to nearly solid
> (9), so a tint or a faint line can be drawn in it.

Opacity is an entry of its own, from its token data, and the two link to each other.

### The terms (approved by the owner)

Each word now and the name that replaces it; each gets its glossary term once agreed. A rename
that reaches the class or token data says so: it regenerates the lists, and needs no reseed (the
seed stores no descriptions or examples).

**CSS has a name for it**

- "AND-chain", "a compound" → **compound selector**: an element and its classes in one rule
  (`button.sf-variant-danger`).
- "bare element rule", "class analog" → **element selector** (`table`); a marker is "a class
  that does what an element selector does, for a thing HTML has no element for".
- "weight" (of a rule) → **specificity**.
- "child step", "sibling step" → **child combinator** (`>`), **sibling combinators** (`+`, `~`).
- "steps aside", "stepped-aside box" → **`display: contents`**: the box draws nothing, and its
  children are laid out as its parent's.
- "width container", "measures", "measured" → **container**, **queries** (as collapse.md says).
- "sublayers" → none: two groups of classes in one layer (CSS's sublayers are nested `@layer`s).
- "plate" → **backplate**: what the browser draws behind text in forced colours.
- "the swatch's gap" → **outline offset**; "the pointer's line" → the hover outline.
- "straight in" → **direct child**.
- "shape" → **aspect ratio** (`sl-aspect-*`), **corners** (a chip's), "the same kind of rule".
- "runtime variables", "runtime channels", "runtime slots", "var" → **custom property**, or its
  kind's name.
- the collapse widths, "width band" → **breakpoints**: the widths a layout stacks and an element
  hides at; "between two breakpoints".
- "its style" → **inline style** (the `style` attribute), so "style" never means a look.

**UI has a name for it**

- "chrome", "chrome box", "chrome padding", "chrome inset" → **surface**: a box with a depth
  (`sf-depth-*`), such as a card or a toolbar (Material's word), painted from the surface shades
  (`--sf-surface-*`); one entry says both. "Theming surface", "styling surface" → "something a
  theme can style", so "surface" never means that.
- "band" → **full-bleed box**: a box running to both sides of the screen (the side margins page's
  word). Reaches the data: three class examples.
- "a mark" (placed on a box), "poke-out" → **badge** or counter, **overhang**; "a layer" (a box
  covering another) → **overlay**. "Mark" stays the editor's formatting; "layer" the cascade's.
- "the node path", "crumbs" → **breadcrumbs**.
- "the Leave question" → **the unsaved-changes prompt**.
- "picker controls", "content-author surface" → **the tools**.
- "text's looks", "looks inside looks" → **text styles**, **nested text styles** (TipTap's
  name): colour, font, size, line height and letter spacing on a span.
- "span block" → **inline node** (ProseMirror's name): a `<span>` kept as an element of its own.
- "content nodes", "a plain node", "serialise" → **blocks**, "a plain block", "saved as".
- "the code box" → **the code editor**.

**One thing, one name**

- "see-through step", "strength class", "strength" → **alpha** (CSS's name: how much a colour
  shows, 0 to 1): an alpha step, an alpha class, a colour's own alpha. Opacity stays a whole
  element's.
- "words" (a fill's, coloured, quiet) → **text**; "the text colour" stays `--sf-fg_primary`.
- "picked", "chosen" → **selected**; "on", "being on" → **current**; targeted stays. The editor
  page says once that a block selected in the editor wears `sf-on-targeted`.
- "the line" (an inset's) → **the inset line**, as `sl-inset-line` says; "the line" stays an
  element's outline (`--sfx-line-*`), and "the start of the line" a line of text. Reaches the
  data: `sl-inset`'s description.
- "fill" (a picture's, `sl-object-*`) → **fit** (CSS's `object-fit`); "fill" stays a colour's.
- "scale token", "palette step" → **range token**, **scale step** (owner: "step" alone means too much).
- "slot labels", "slot positions", a look's "slot" → **step names**, **steps**, **theme value**;
  "composition slot" → **pair property**: the custom property through which a class pair makes
  one CSS property; "carrier class" → "the colour class". "Slot" is then only Vue's `<slot />`.
- "publishes", "passes", "passed by", "emit", "auto-derived" → **sets**, **set by**, **writes**,
  **made from**; "padding contract" → `--sf-padding`; "inset compounds" → "the compound
  selectors for an inset on a surface".
- "JS-detected", "author-declared" → **set by code**, **written by the author**; "interaction
  modifier" → **state class**; "membership marker" → **the `sf` class**; "baseline", "floor" →
  **base style**: the look a theme gives an element by itself; "bare fallback" → "a rule for the
  class alone".
- "activation class" → **the theme class**; "class definition overrides" → "its own rules for
  classes"; "default theme" → **root theme**; "the page's ground" → **the page's surface**; "the
  neutral range" → **the surface range**.
- "gets a warning" → **flagged as a problem** (or a suggestion).
- Plain words: "residual" → what's left; "axes" → depth, loudness, size, variants and states;
  "delineates" → sets apart; "let go" → isn't drawn; "viewport-flush" → touches the screen's
  edge; "the vocab" → the vocabulary; `--sf-X` → `--sf-name`; "loud hover" → hover on a loud box.

**Ours, kept** (no CSS or UI name fits; each explained once): fill and ink (systems differ:
Primer's emphasis and fg, Radix's solid and text); depth (Material's elevation, said once);
loudness, loud and quiet (Material's emphasis, said once); colour role (Material's); stuck (CSS's
`scroll-state(stuck)`) and pinned (`sl-pin-*`); flow container (Andy Bell's flow); measure
(typography's line length); problem and suggestion (ESLint's rule types); inset; collapse; root
theme; fixed CSS; the part kinds.

### The glossary's entries (draft, for the owner)

Each entry: the term and the forms lint looks for (✓ checked; ✗ an everyday word the pass links),
then its definition in three layers (anyone; whoever works with it; the CSS or UI name), then
where to read more. "From the data" means the entry shows a class's or token's meaning as kept
there, not text of its own. Section names are today's; the pass renames some, and the entries
follow.

**Spec: tokens and custom properties**

- **Token** (token, tokens ✓): a named value a theme sets, such as a colour or a size, which
  classes read instead of a fixed value. Change the token and everything using it changes. In CSS
  it's a custom property whose name starts `--sf-`. More: tokens.md, "Tokens".
- **Range token** (range token, range tokens ✓): a token that comes as a fixed set of steps, such
  as text sizes from xs to 9xl. The steps are the same in every theme; a theme sets each one's
  value. Its name ends in its step after a hyphen (`--sf-text-xl`). More: tokens.md, "Tokens".
- **Scale step** (scale step, scale steps): one value in an ordered set of names or numbers: a
  range token's (xs, sm, md; 1 to 9) or a class family's (`sf-depth-0` to `sf-depth-3`).
- **Semantic token** (semantic token, semantic tokens ✓): a single token with a meaning in its
  name, such as the colour text is drawn in or the page's width. Its name joins words with
  underscores (`--sf-fg_primary`). More: tokens.md, "Tokens".
- **Alpha** (alpha ✓): from the data (`--sf-alpha-*`). Links to opacity.
- **Opacity** (opacity ✓): from the data (`--sf-opacity-*`). Links to alpha.
- **Custom property** (custom property, custom properties ✓): a named value CSS rules share,
  written `--name: value` and read with `var(--name)`. Tokens, layout channels and pair
  properties are all custom properties. More: MDN, "Using CSS custom properties".
- **Layout channel** (layout channel, layout channels ✓): a custom property a spacing class sets
  for a layout to read: `sf-gap-md` sets the gap that `sl-stack` spaces its blocks by. It applies
  to the element wearing the class only, never to what's inside it. More: custom-properties.md,
  "Layout channels".
- **Pair property** (pair property, pair properties ✓): the custom property through which two
  classes make one colour together: `sf-bg-primary-5` picks the colour, and `sf-bg-alpha-3` how
  strongly it shows. More: custom-properties.md, "Pair properties".

**Spec: colour**

- **Fill** (fill, fills ✗): the colour a coloured box is painted with, such as a loud button, a
  tint or an avatar. It stays bright, so a thin line in it may not show; that's the ink's job.
  More: tokens.md, "Fill and ink".
- **Ink** (ink, inks ✓): a colour's version for lines and marks on the page, such as the line round
  a field, a tick or a coloured icon. It stands out from the page enough to be seen (3:1, WCAG
  1.4.11). More: tokens.md, "Fill and ink".
- **Colour role** (colour role, colour roles ✓): a colour with a meaning: primary (the brand),
  danger, warning, success or info. A class names the role, and the theme picks its colour.
  Material's term. More: classes.md, "Variants — sf-variant".

**Spec: classes**

- **Vocabulary** (vocabulary ✓): the classes the system knows, which pages, themes and components
  all use. Kept small: a class joins only if its meaning holds under any theme. More:
  vocabulary.md, "Vocabulary governance".
- **Bundle** (bundle, bundles ✓): a class that sets several looks together for one meaning, such
  as a depth or a heading's level. Which CSS properties it sets is the theme's choice. More:
  classes.md, "Bundles — sf-bundle".
- **Depth** (depth ✗): how far above the page a box seems, from 0 (flat on the page) to 3 (above
  everything, like a modal). The theme shows it its own way: by shade, shadow or edge. Material
  calls it elevation. More: classes.md, "Depth".
- **Surface** (surface, surfaces ✗): a box with a depth, such as the page, a card or a toolbar,
  and the neutral shades such boxes are painted from (`--sf-surface-*`). Material's term. More:
  classes.md, "Depth".
- **Loudness** (loudness, loud, quiet ✓): how much attention a block asks for, from 1 (quiet, like
  a footnote) to 3 (loud, like a screen's main action), the same on every page. The theme decides
  how each level looks. Material calls it emphasis. More: classes.md, "Loudness".
- **Variant** (variant, variants ✗): a class saying what role an element plays (danger,
  featured, success), which the theme shows in its own way; never a way to make something
  louder. More: classes.md, "Variants — sf-variant".
- **Element marker** (element marker, element markers ✓): a class naming a kind of thing HTML has
  no element for, such as a chip or a tag, so a theme can style it as it styles a button. More:
  element-markers.md, "Element markers — sf-element".
- **Base style** (base style, base styles ✓): the look a theme gives an element on its own,
  before any class: a button's, a field's. Classes on the element build on it. More:
  element-markers.md, "Element markers — sf-element".
- **Context class** (context class, context classes ✓): a class saying what situation an element
  is in, such as touching the screen's edge or loading (`sf-is-*`). Code adds it while it's true,
  or the author writes it where it's a plain fact. More: context-and-states.md, "Context —
  sf-context".
- **State class** (state class, state classes ✓): a class saying how a person can use an element
  or is using it, such as hovering, pressing or having it selected (`sf-on-*`). It shows over a
  context class. More: context-and-states.md, "States — sf-state".
- **Selected**, **targeted**, **current** (✗): from the data (`sf-on-selected`,
  `sf-on-targeted`, `sf-on-current`).

**Spec: CSS's own terms**

- **Cascade layer** (cascade layer, cascade layers ✓): a named tier of CSS rules; a rule in a
  later tier wins over one in an earlier tier, however exact the earlier one is. The system's
  tiers run from the reset up to high contrast. More: cascade-layers.md, "Cascade layers"; MDN,
  "@layer".
- **Specificity** (specificity ✓): how exactly a rule picks out an element. Within one cascade
  layer the more exact rule wins: a rule for "a card that's also featured" beats one for any card.
  More: MDN, "Specificity".
- **Compound selector** (compound selector, compound selectors ✓): agreed in "A glossary".
- **Element selector** (element selector, element selectors ✓): the part of a rule that names an
  element by its tag, such as `button` or `table`, so it styles every one. CSS calls it a type
  selector. More: MDN, "Type selectors".
- **Combinator** (combinator, combinators ✓): the sign in a selector that says how two elements
  are related: `>` a child, `+` the next sibling, `~` any later sibling. More: MDN, "Combinators".
- **`display: contents`** (✗, written as code): makes a box draw nothing of its own, so what's
  inside is laid out as if the box weren't there. A layout block's inner box uses it, so its
  blocks are the layout's own items. More: component-blocks.md, "Rules are written for the page's
  HTML"; MDN, "display".
- **Inline style** (inline style, inline styles ✓): a value written in an element's own `style`
  attribute, such as `color: red`. It beats every theme rule, so a theme change doesn't reach it.
  More: page-format.md, "Theme values, or a value of its own".
- **Direct child** (direct child, direct children ✓): an element straight inside another, with
  nothing between.
- **Out of flow** (out of flow, out of the flow ✓): taken out of the page's normal order, so it
  pushes nothing aside and nothing makes room for it. More: placing-over.md, "Placing a box over
  another".
- **Top layer** (top layer ✓): where the browser draws popovers and dialogs: above the whole page
  and outside its layout. More: collapse.md, "Container-responsive collapse"; MDN, "Top layer".

**Spec: layout**

- **Container** (container, containers ✓): a box that what's inside it can ask about its width,
  so a layout stacks when its own space is narrow, not the screen. Only some boxes are containers
  here. More: collapse.md, "Which box is the container"; MDN, "CSS container queries".
- **Container query** (container query, container queries ✓): a CSS rule that applies by a
  container's width rather than the screen's (`@container`). More: collapse.md,
  "Container-responsive collapse".
- **Breakpoint** (breakpoint, breakpoints ✓): one of the site's widths (xs, sm, md) at which a
  layout stacks its items, or an element hides or shows. The same under every theme. More:
  collapse.md, "Container-responsive collapse".
- **Collapse** (collapse, collapses, collapsing ✓): a layout stacking its items into one column
  when its space is at or below a breakpoint. More: collapse.md, "Container-responsive collapse".
- **Inset** (inset, insets ✓): from the data (`sl-inset`).
- **Inset line** (inset line ✓): where an inset's content starts: the inner edge of its side
  margins. `sl-inset-line` puts a box's content back on it. More: side-margins.md, "Side margins
  and full-bleed".
- **Bleed** (bleed, bleeds, bleeding ✓): from the data (`sl-bleed`).
- **Full-bleed box** (full-bleed box, full-bleed boxes ✓): a box running to both sides of the
  screen, such as a coloured section across a page. More: side-margins.md, "Side margins and
  full-bleed".
- **Measure** (measure ✓): the longest a line of text gets in a reading column, 65 characters' width
  unless set; the typographer's word for line length. More: layout.md, "Layout primitives".
- **Aspect ratio** (aspect ratio, aspect ratios ✓): a box's width to its height, such as 16:9 for a
  video (`sl-aspect-*`). More: layout.md, "A picture's space before it loads".
- **Fit** (fit ✗): how a picture fills its shape: cropped to cover it, whole inside it, stretched,
  or at its own size (`sl-object-*`; CSS's `object-fit`). More: layout.md, "A picture's space
  before it loads".
- **Flow container** (flow container, flow containers ✓): a box whose blocks get the theme's space
  between them, such as the page, a quote or a list item. A box with a layout spaces its blocks by
  its own gap instead. After Andy Bell's "flow". More: page-format.md, "Space between blocks".
- **Scroll area** (scroll area, scroll areas ✓): a box whose content scrolls inside it, sideways or
  up and down (`sl-scroll-x`, `sl-scroll-y`). More: scroll-areas.md, "Scroll areas and pinned
  elements".
- **Pinned** (pinned ✓): kept at its scroll area's edge while content scrolls under it
  (`sl-pin-*`), like a table's header row. More: scroll-areas.md, "Scroll areas and pinned
  elements".
- **Stuck** (stuck ✓): pinned and at the edge right now, with content passing under it
  (`sf-is-sticky`); CSS's own word. More: context-and-states.md, "Context — sf-context".
- **Placed box** (placed box, placed boxes ✓): a box set over another with `sl-over`, such as a
  badge on a card's corner. It isn't spaced or counted as a block. More: placing-over.md,
  "Placing a box over another".
- **Overlay** (overlay, overlays ✓): from the data (`sf-is-overlay`).
- **Overhang** (overhang ✓): how far a badge sticks out past the corner of the box it's on; the
  theme sets it. More: placing-over.md, "Placing a box over another".
- **Badge**, **counter** (✓): from the data (`sf-badge`, `sf-counter`).

**Spec: pages and blocks**

- **Block** (block, blocks ✗): one piece of a page: a paragraph, a heading, a picture, a card.
- **Component block** (component block, component blocks ✓): a block drawn by a component, such as
  a Card or Columns, rather than a plain HTML element. It's two boxes: its own, and one inside
  that its blocks go in. More: component-blocks.md, "Component blocks".
- **Text style** (text style, text styles ✓): one of the looks text can take from the theme: its
  colour, font, size, line height or letter spacing, written on a span. TipTap's name. More:
  page-format.md, "Text styles".
- **Inline node** (inline node, inline nodes ✓): a `<span>` the editor keeps as an element of its
  own, with an id or a class, rather than as styled text. ProseMirror's name. More:
  page-format.md, "Text styles".
- **Problem**, **suggestion** (✗): what the editor flags on a page: a problem is wrong, a
  suggestion worth changing. The theme draws them (`sf-is-error`, `sf-is-warning`). ESLint's names
  for the two kinds of rule. More: validator-rules.md, "Validator and linter".

**Spec: themes and the system**

- **Theme** (theme, themes ✗): token values and rules that decide how the classes look; a theme
  sets only what it changes. More: themes.md, "Themes".
- **Root theme** (root theme ✓): the theme always active under every other, so whatever a theme
  doesn't set keeps its value. More: docs/theme-system/root-theme/README.md, "The root theme".
- **Theme class** (theme class ✓): the class that turns a theme on for its element and everything
  inside, usually on `<html>` (`.theme-editorial`). More: themes.md, "Themes".
- **Fixed CSS** (fixed CSS ✓): the system's own CSS, the same under every theme: what the layout
  classes do, high contrast's rules, the reset. A theme can't change it. More: layout.md, "Theme
  contract".
- **High contrast** (high contrast ✓): a setting (on Windows) that swaps every colour for the
  person's own and drops fills and shadows; CSS calls it forced colours. More: high-contrast.md,
  "High contrast".
- **Backplate** (backplate ✓): a block of background colour the browser puts behind text in high
  contrast, so the text can be read. More: high-contrast.md, "High contrast".
- **Outline offset** (outline offset ✓): the gap between an outline and the element it's round.
  More: MDN, "outline-offset".

**Root theme**

- **Part** (part, parts ✗): a custom property the root theme's rules pass among themselves
  (`--sfx-*`), such as a line's thickness; pages and components never set one, and the app reads
  three. More: docs/theme-system/root-theme/parts.md, "Parts".
- **Bridge** (bridge, bridges ✓): a part a depth sets so a later rule can read its value, such as
  its surface's colour. More: docs/theme-system/root-theme/parts.md, "Bridges".
- **Glow** (glow ✓): the ring of colour round a filled box that is current or selected. More:
  docs/theme-system/root-theme/parts.md, "Fill parts".

**Editor**

- **Attributes panel** (Attributes panel ✓): the editor's panel listing a block's classes and
  settings, and why it has a warning. More: editor.md, "The editor".
- **Code view** (code view ✓): the editor's view of the page as HTML, which can be edited. More:
  editor.md, "The code view refuses what isn't the page's form".
- **Breadcrumbs** (breadcrumbs ✓): the row under the editor's top bar naming the blocks around the
  cursor; a click on one selects it. More: editor.md, "The editor's screen".
- **Unsaved-changes prompt** (unsaved-changes prompt ✓): the question asked before leaving a page
  with changes not saved. More: editor.md, "The editor's screen".
- **Tools** (tools ✗): the editor's controls that set a block's classes: colours, corners, text
  styles. More: editor.md, "The tools offer the theme's values only".
- **Node view** (node view, node views ✓): a block the editor draws with a Vue component. TipTap's
  name. More: component-blocks.md, "Component blocks".

### The custom properties page

First, as it breaks the spec's scope: 11 `--sfx-` parts and a file name. Its table mixes the
three groups. Measured in the fixed CSS (2026-12-05): it reads `--sfx-line-width`,
`--sfx-line-gap` (high contrast's ring outside a line, a swatch's focus there) and
`--sfx-ring-alpha` (the default focus outline), and sets and reads `--sfx-inset-margin`,
`--sfx-inset-width` and `--sfx-bleed-width` itself (the `sl-inset` and `sl-bleed` rules); the
rest only the root theme sets and reads.

| Today                                                                                                             | After                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opens "Six kinds", over a table of nine                                                                           | Opens with what it covers: the custom properties a theme or component meets, by kind, and the prefix rule                                                                    |
| Rows: theme token, composition slot, layout channel                                                               | Stay                                                                                                                                                                         |
| Rows: bridge, line, fill, text, text step and colour parts                                                        | To `docs/theme-system/root-theme/parts.md`, a table at its top of the root theme's parts, without `--sfx-inset-margin`                                                       |
| `--sfx-inset-margin`: in the bridge row, and in `parts.md`'s Bridges table and its "Exception" paragraph          | To `how-its-built.md`, with `--sfx-inset-width` and `--sfx-bleed-width`: the fixed CSS's own                                                                                 |
| The three parts the app reads: no spec text; their meaning only in the root theme's Line parts and Keyboard focus | New section, "Parts the app reads" (below), and a row in the table. New text, not new behaviour: the contract was in the code only. The root theme's pages keep their values |
| Composition slots: "(not a bridge)"                                                                               | "(not a part only rules write)"                                                                                                                                              |
| Layout channels: "from the list in `shared/layouts.ts`, `CHANNELS`"                                               | Dropped; the reset's code reads the list, and the list cites this section                                                                                                    |

The new section:

> Three `--sfx-` parts are read by the app's own CSS, the same under every root theme, so a root
> theme that draws what they describe passes them. Each is registered as not inherited, so a
> box's part doesn't reach the boxes inside it.
>
> | Part               | Says                                                                 | Read by                                                  | Unset           |
> | ------------------ | -------------------------------------------------------------------- | -------------------------------------------------------- | --------------- |
> | `--sfx-line-width` | how wide the line round an element is                                | high contrast's focus ring, drawn outside the line       | `--sf-stroke-2` |
> | `--sfx-line-gap`   | the gap between that line and the element                            | the same ring; a swatch's focus outline in high contrast | no gap          |
> | `--sfx-ring-alpha` | the focus ring's strength: 0 for a look that shows focus another way | the default focus outline                                | full            |

Left for their own pages: `classes.md` says a class "sets by contract" a bridge (`--sfx-*`) and
names `--sfx-depth-shadow`; bridges are the root theme's.

**Checks:** `pnpm test` (the guard's counts: `custom-properties.md` to 0; citations of moved
sections land). No code, seed or live step beyond the push.

### The classes page

| Today                                                                                      | After                                                                                              |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Opens "Six layers in cascade order"; it covers four                                        | Opens with the four layers it covers, and where markers, context, states and the layers' order are |
| A class "sets by contract" a bridge (`--sfx-*`)                                            | Rules read "an `--sfx-` part its rules pass" (custom-properties.md)                                |
| Variants: how a variant on a box looks at each loudness, a floating tint's fill and shadow | To `docs/theme-system/root-theme/README.md`, "A variant on a box": our root theme's looks          |
| Its "Coloured text" sentence                                                               | Dropped: "Coloured words" there says it exactly                                                    |
| "Quiet is a shade of the text around it"                                                   | To the same page, whole: how our root theme draws quiet                                            |
| Its last sentence: a marker worn with a depth needs a compound with it                     | Stays, under Depth: the layers make it so for any theme                                            |

### The page format page

Nearly every paragraph mixes a page rule with how a tool behaves or how it's built: 8 dates, 7
code names, and its opening is the tools' view (`node.attrs.class`).

| Today                                                                                                | After                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Opens "Picker choices land in storage by a uniform pattern"                                          | Opens with what it covers: the one form a page is written in, which the editor saves and reads back and an author writes in the code view; other forms aren't read as it (why: converting means copying the browser's reading of CSS). Then: a colour a class pair, a step one class                                                                                                 |
| "No tool writes a value of its own into a block's style"                                             | Spec: a block's own style beats every layer, so no state or theme changes it. The editor page: no tool writes one; one pasted or written is kept; a pick replaces what it overrides                                                                                                                                                                                                  |
| The colour tools, Corners and "A look of its own": a page rule and a tool's behaviour in each        | Spec, one section, "Theme values, or a value of its own": colours, corner sizes and text looks come from the theme; one of a block's own is kept and shows, and `prefer-theme-*` point it out; why. The editor page, "The tools offer the theme's values only": the rows, "Not a theme size", a pick replacing one, names kept from class to class, free colours a tool of their own |
| Text's looks, formatting or a span block, looks inside looks, a look on other formatting             | Stay. TipTap's and ProseMirror's workings and the function and file names to `how-its-built.md`; the code view's messages to the editor page; "with a mark per look…" as the why                                                                                                                                                                                                     |
| The converter's link (`todo.md`)                                                                     | Dropped: the to-do has it                                                                                                                                                                                                                                                                                                                                                            |
| Content renders through TipTap: the page shell, a collection's sheet, the fixed CSS and the gap list | Spec keeps: a page looks the same edited and published. Where it's shown to the editor page; the fixed CSS reading the gap list to `how-its-built.md`                                                                                                                                                                                                                                |
| Elements, Space between blocks, Defaults                                                             | Stay, without file and function names                                                                                                                                                                                                                                                                                                                                                |
| Pasted text as span blocks, accepted                                                                 | Stays, a limit, without the date                                                                                                                                                                                                                                                                                                                                                     |
| Corners: "one list" of the properties that set a corner                                              | `how-its-built.md`                                                                                                                                                                                                                                                                                                                                                                   |

What cites it follows: the three `prefer-theme-*` descriptions to the new section; the colour and
corner checks' and tools' comments to the editor page's.

### The layout page

| Today                                                                 | After                                                                                                                        |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| A theme changes layout through "breakpoints"                          | Untrue: the collapse widths are the site's, one set, stored with no theme. "Gap, padding, the page's margin and width"       |
| Theme contract: themes set "max-width, minimum column width"          | Untrue: those are an author's `--sl-measure` and `--sl-min`. The page's width (`--sf-width_page`) instead                    |
| "So their CSS is fixed": the files, the generator, the DB vocabulary  | The rule (fixed, a layer after the theme's, a theme's rules looks only) under Theme contract; the rest to `how-its-built.md` |
| Same: "Nothing enforces that yet", as a scoped theme rule would win   | The to-do's `no-layout-on-sl-classes`, as why it's needed                                                                    |
| One arrangement per box, and a picture's space: the lists' code names | Dropped (the lists' comments cite these sections); `SHAPES` and `FILLS` to `how-its-built.md`                                |
| A picture's space: two dates, "as it always has"                      | Dropped; "so there's one way to give a picture its size" stays as the why                                                    |
| The author's sizes: three of five                                     | `--sl-measure` added. The sizes as data joins step 4; whether a theme picks the editor's sizes parked in `todo.md`           |

### The collapse page

| Today                                                                                                           | After                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opens "Collapse responds to the space around a layout"; never says whose the widths are                         | Opens with what it covers: stacking, hiding and showing by the space around a box. The widths (xs, sm, md) are the site's, one set under every theme                   |
| The widths' one unit, inside "A hidden block leaves nothing behind"                                             | Up to the opening, with its why: so the widths can be put in order (640px and 40rem can't be, before the page knows its font size)                                     |
| "Nothing else is a width container", last                                                                       | Up, after the list of what becomes one: it ends that list's "only these boxes"                                                                                         |
| A popover "scrolls with the theme's fade"                                                                       | "scrolls as any scroll area" (scroll-areas.md): what its edges show is a theme's                                                                                       |
| A popover: the editor's "⋮" and block settings panel as the examples                                            | Said of any menu and any panel with a width of its own; the editor page already says why "⋮" holds Code view on a narrow row                                           |
| Two `(owner, …)` with dates                                                                                     | Dropped                                                                                                                                                                |
| A hidden block: `widthBands` in `slLayout.ts`; each width band writes hiding, spacing and "after another block" | To `how-its-built.md`. The page keeps the rule: block spacing, divide lines and a theme's "after another block" count only the blocks shown at this width              |
| "Each block looks back past hide/show blocks", so a long run is slow                                            | The workings to `how-its-built.md`; the page keeps the limit and its fix: a long run of blocks that each hide or show is slow; blocks that hide together go in one box |

**Checks:** `pnpm test` (the guard's counts: `collapse.md` to 0). No code, seed or live step
beyond the push.

## Mixed paragraphs (for step 3)

Found so far; the move adds the rest.

- sl- layout subsystem, "So their CSS is fixed": a spec rule, the CSS's files, and open work
  ("Nothing enforces that yet").
- Context, `sf-flush`: its meaning, and a Follow-up (`sl-pad-*`).
- Keyboard focus: a spec rule, with our 2px ring and dates.
- The custom property table: `--sf-` and `--sfx-` rows together.
- Variants, "Quiet passes its strength": a part.
- Text's looks, and Content renders through TipTap: page rules with the files that do them.
- The colour tools and Corners: what a page keeps, with how the tools behave.
- The token lists and the element marker list: meanings with the root theme's looks.
- Surfaces, Bridges' opening sentence and the sf- classes' opening: spec with the root theme's
  parts (all go whole to the page their table row names).
- Validator and linter's opening paragraph: its rules, and "(later)" for the IDE linter and a
  theme's save.
- Any paragraph naming `--sfx-` parts from more than one of the three groups.

## Progress

- **Step 1** (2026-12-04): moved, a throwaway script finding each old paragraph in exactly
  one new file; the guards in place; reviewed, its nine findings fixed, and the hand-typed page
  and doc lists checked both ways.
- **Step 2a, planned** (2026-12-04): the 121 meanings agreed kind by kind;
  a plan review's twelve findings checked: the mechanical ones fixed in the plan; the disabled
  pair's meanings rethought with the owner (each says what it's for, so no exception and nothing
  to merge); the unread description column to go; the variants rule's example without a
  theme's colours.
- **Step 2a, live** (2026-12-04): the class data in `shared/vocabulary.ts`, the 15 lists and two
  new ones made from it, the description column dropped, locally and on live after the push. The
  vocabulary rows, the junction and the stylesheet are the same as before. Next: step 2b.
- **Step 2b, direction agreed** (2026-12-04): the spec's tokens as typed data, not the W3C
  format; font slot 3 stays, a theme's to use where it wants as with 2, and the root theme points it at font 1. A plan review's seven findings checked and fixed in the
  plan: the test theme as a fourth copy and `setToken`'s other caller; `--sf-shadow-opacity`
  missing; four root-theme looks, not three; `classes.md`'s token-made examples stay examples;
  one spec loader for the docs check; the `TokenName` type made per range; `shared/`'s first
  import. The 14 ranges' meanings agreed (2026-12-05); then, with the owner, which classes a
  setting makes joins the spec, so the generator stops guessing it from names. A review of the
  whole of 2b: five findings checked and fixed in the plan (the stylesheet's order and sections
  stay the generator's; the property a class sets is in the data; the seed's version and live
  reseed; the swatches' strength from the spec; the todo row). The 25 semantic tokens' meanings
  agreed (2026-12-05). Next: build it.
- **Step 2b, built locally** (2026-12-05): the tokens in `shared/tokens.ts`, each with its class
  families, whose class name prefixes the generator now writes from; a colour's own strength is a
  map beside the tokens (`STRENGTHS`), typed by the token names, as it can't sit in the entry it
  names without a circular type. `tokens.md`'s two lists made from it; `docs/editor.md` says the
  site's frame puts the page margin round the header and footer. The stylesheet and the theme
  tokens' rows are the same byte for byte but for font 3; seeded locally (2.127.0); the Font tool
  offers 3. A review's six findings checked: the seed's comments cut to the root theme's reasons
  (one said the brand's ink was step 6); the app's frame left `side-margins.md` for
  `docs/editor.md`; each family's classes named by what they paint, not their order; a cast
  dropped; a class named after a step typed to come only from a range, and a strength to be a
  colour's number; the text looks' class starts parked with the editor's tools in `todo.md`.
  Next: commit, push and `pnpm seed:live` with the owner's go-ahead.
- **Step 2b, live** (2026-12-05): pushed and live reseeded with 2.127.0; live serves the seed's
  stylesheet byte for byte. Next: step 2c.
- **Step 2c, direction agreed** (2026-12-05): a first idea (all 30 rules as one data list)
  reviewed; its six findings agreed: the planned rules to `todo.md`, descriptions in each rule's
  code, the list's own bullet look, no "whose" field yet, the wording pass's other pages. Data
  stays TypeScript, not YAML or JSON: its names are typed. Next: a plan review, then the 19
  descriptions with the owner.
- **Step 2c, planned** (2026-12-05): a plan review's seven findings checked (prettier's nesting
  shown, the hook's packages and the type test's missing description confirmed, three homeless
  reasons spot-checked) and fixed in the plan: each bullet one line, with a prettier check; every
  homeless reason listed, nothing true dropped, its home improvable in step 3; the hook reports
  rules it can't load; the type test, the `files` count, the READMEs and the chunk size; the
  description rules made exact (where a rule holds, never who checks it; no message quoted);
  notes for the build. Next: the 19 descriptions with the owner, the elements' first.
- **Step 2c, descriptions agreed** (2026-12-05): all 19, under "The agreed descriptions", with
  what moves where. A one-line why on each rule's line (as an editor warning's) was weighed and
  left: links that land on the cited section are parked in `todo.md` instead. Next: build.
- **Step 2c, built** (2026-12-05): the 19 descriptions in their rules, the page's two lists made
  from them, the reasons moved, the 11 planned rules and three new items in `todo.md`; the editor's
  rules chunk is 71 KB gzipped. Next: commit and push with the owner's go-ahead, then step 3.
- **Step 3, started** (2026-12-05): the clean-page list and the custom properties page's changes
  planned; the three `--sfx-` groups measured in the fixed CSS; agreed. Bridges stay the root
  theme's until the theme editor uses one (`docs/README.md` says so).
- **Step 3, custom properties done** (2026-12-05): the page's guard counts at 0; `pnpm test`
  passes; committed and pushed. The parts as data planned as a later step.
- **Step 3, classes done** (2026-12-05): no `--sfx-` part left; `pnpm test` passes; committed
  and pushed. The layer order's three copies added to the later parts-as-data step.
- **Step 3, page format done** (2026-12-05): agreed and made; the page's guard counts at 0; what
  cited its old sections follows; committed and pushed.
- **Step 3, layout done** (2026-12-05): agreed and made; two untrue claims fixed (a theme's
  "breakpoints", its "max-width, minimum column width"); the page's guard counts at 0;
  committed.
- **Step 3, collapse done** (2026-12-05): agreed and made; the widths said to be the site's, in
  one unit, at the top; the workings to `how-its-built.md`; the page's guard counts at 0;
  `pnpm test` passes; committed. "Clear words" added to a clean page: the page invents "width
  container" and "measures" where CSS says container and container query.
- **Step 3, collapse reworded** (2026-12-05): agreed and made; CSS's container, container query,
  size containment, container query units and top layer in place of our words; a box "is a
  container" and an element "queries" one, where "measures" said both; the renamed sections'
  citations follow.
- **Step 3, side margins done** (2026-12-05): agreed and made, with clear words; the page width's
  80rem and the squared corners at the screen's edge to the root theme's page; the app's places
  that show a document left to `docs/editor.md`, which already says them; a pinned item's edge
  said as the CSS does it.
- **Examples checked** (2026-12-05): an example under a rule joins a clean page; `pnpm test` runs
  each fenced `html` block in the theme docs through the validator (element rules on the HTML,
  CSS rules on each element's own style), and `html incorrect` must break one. It found the side
  margins example's picture with no size. Fenced `css` blocks aren't checked: the CSS rules say
  whose CSS they're for, which a block doesn't.
- **Passes split** (2026-12-05): clean, clear words and examples, each over every page;
  examples wait for their own session.
- **Step 3, scroll areas clean** (2026-12-05): agreed and made; the root theme's looks (fade,
  pinned shadow, frame arrow) to its page, measured from its rules; the overflow composable to
  `how-its-built.md`; the cluster's rules out of the component author's part; the page's guard
  counts at 0. "How a pass runs" agreed: agents do the pages, this session manages.
- **Step 3, placing over clean** (2026-12-05): its dates and owner tags dropped, and the badge
  component's name (its own comment says the same); every other claim checked true against the
  code. For clear words: "gets a warning" means a problem.
- **Step 3, the main page clean** (2026-12-05): its example as the HTML form, where a JSON array
  wasn't how classes are kept; the editor's node field left to `docs/editor.md`. For clear words:
  "content nodes", "a plain node" and "serialise" are the editor's words, and the `sf-` line's
  four groups don't match the layers.
- **Step 3, vocabulary clean** (2026-12-05): an opening; bare element rules in
  `sf-element`, not `sf-bundle`; the vocabulary is what the spec's pages list; the numbered
  steps with no order are the typefaces' (primary, alpha and weight are ordered); `sf-flush` and
  `sf-boundary` in the naming table. The naming table by kind with examples, not name patterns,
  and element markers in it. The patterns themselves, the slot-label rule's too, are a to-do
  (owner). For clear words: "AND-chain" (a compound
  selector), "bundle", "slot labels", "interaction modifier", "viewport-flush", "JS-detected".
- **Step 3, cascade layers clean** (2026-12-05): an opening; three untrue claims fixed (the
  element layer's examples, what the reset holds, `ui` "below every system class"); the bundle
  list complete, `sf-flush` with context; the unlayered-CSS paragraph with the layers. The tie
  rule's "whatever the class names" means not their alphabetical order; the order number holds
  within the root's rules and within one theme's, as a scoped rule beats the root's, so a theme
  restyling what a modifier changes restyles the modifier too (owner). For clear words: "sublayers" (one layer's
  two blocks), "emit", "chrome box", "JS-detected", "auto-derived", `--sf-X`.
- **Step 3, tokens clean** (2026-12-05): an opening; dates and owner tags dropped; the root
  theme's pointing of inks at fills to its page; how the colour tools offer colours to
  `docs/editor.md`; the class pair's workings, said already on the custom properties and page
  format pages, dropped here; the brand alias as `--sf-primary-N`. Strengths come from the alpha steps, a step or worked out from one (owner); the
  root theme's 15 written-in numbers are a to-do. "Bundles paint solid and don't participate" dropped: vague, and what's true in it is said elsewhere (owner). For clear words: "strength class", "see-through step" and "alpha class" for one thing;
  "colour role", "runtime modifier var", "class layer", "palette utilities", "carrier", "mode".
- **Step 3, element markers clean** (2026-12-05): an opening; the root theme's corners to its
  page; "tighter alpha border" dropped, untrue now (a chip's edge on a button is a button's);
  history dropped. Open with the owner: the root theme's `sf-avatar` sets its display and
  centring, which a marker never carries; the opening's "via bare element rules" waits on
  whether bare element rules stay. For clear words: "class analog", "baseline", "floor" and
  "membership marker" for one idea; "shape" as a rule's form; "residual", "axes", "the vocab".
- **Step 3, context and states clean** (2026-12-05): an opening; the root theme's chrome
  padding, contained look and picked/targeted looks to its page (a layout check's citation
  follows); the `sl-pad-*` follow-up to `todo.md`. For clear words: "chrome", "author-declared",
  "JS detection", "delineates", "bare fallback"; "picked" and "selected" for one thing.
- **Step 3, high contrast clean** (2026-12-05): the fixed CSS's file to `how-its-built.md`; the
  glow and cards' and modals' edges, the root theme's, to its page. `forced-color-adjust: none`
  stays: a theme author needs to know the browser leaves on and picked alone. For clear words:
  "let go", "a plate", "the swatch's gap", "the pointer's line".
- **Step 3, themes clean** (2026-12-05): already clean, unchanged. A theme sets only what it
  changes, not "the expected case is a complete theme" (owner: themes built on others). The
  example's 4px `border-left` stays: a box's own border, like its padding, is the theme's
  (owner); layout is what a theme doesn't control. For clear words:
  "activation class", "class definition overrides", "complete" and "sparse theme".
- **Step 3, component blocks clean** (2026-12-05): an opening; the rewriter's code names to
  `how-its-built.md`; dates dropped; "what can't be rewritten" completed from the code (a `:has()`
  inside `:not()`, `:is()` or `:where()`, and a selector naming the boxes' markers). The warning
  for such a theme rule reaches only the server's log, till `valid-selector-shape`. For clear
  words: "width container" and "measures" (collapse.md's "container" and "queries"), "child
  step", "sibling step", "weight", "steps aside", "content tree", "emitted", "width band".
- **Step 3, validator rules clean** (2026-12-05): already clean. Two descriptions said less
  than their rules check (`no-overflow-hidden`'s one-axis overflows, `no-content-sized-box`'s
  maximum width), now said; an editor check's comment no longer says "once built". For clear
  words: "width container" and "measure", "a box that can hold blocks", "straight in", "steps
  aside"; the two lists say where their rules hold in different ways.
- **Step 3, root theme page clean** (2026-12-05): an opening; dates, owner tags and history
  dropped, the reasons kept; inks before coloured words; two untrue claims fixed (dark's field
  edge is 6.05:1, not 6.61, measured on the old near-black field; dark's tints aren't made from
  near-black, and the seed's comment saying so follows); `sf-on-selected` among the brand's words;
  square corners at the screen's edge keep the fourth side's on a box flush on three; the blur
  parked in `todo.md`. For clear words: "chrome", "delineates", "the neutral range", "band", "the
  page's ground", "the code box", "a box flush on three sides" (a panel).
- **Step 3, root theme parts clean** (2026-12-05): dates, owner tags and history dropped, the
  reasons kept in the present tense; the tables complete (picked reads the colour parts, every
  fill's words the strength, the surface bridge's other readers); "a filled box that is on looks
  nearly as it does off" dropped, untrue since the glow. To check in Chrome: the glow shows on
  every loud-2 or loud-3 box that is on, a plain tint too, where the page and the seed's comment
  say a fill. For judgement later: the fixed reset registers the root theme's own parts; the
  default focus outline is fixed CSS, described here as the root theme's. For clear words: the
  Bridges section's words, "passed by" against "set by", "loud hover", "see-through step".
- **Step 3, how it's built clean** (2026-12-05): an opening; collapse's CSS named, where "the
  CSS" leaned on its old page; a history line in the present tense; a bleeding inset inherits
  the inset width; the per-bundle note cites the Bridges warning it answers. For clear words:
  "publishes its padding", "the padding contract", "inset compounds", "chrome inset", "steps
  aside", "measured" for `100cqi`, "read by descendants rather than the same element".
- **Step 3, references clean** (2026-12-05): the opening lists the topics; the to-do and
  `sf-document` cited in the checked form; every outside claim checked against its source but
  Kevin Powell's (no link). For clear words: `breakout` as a name only one grid uses, "the line",
  "asks that box" (queries), BEM's "the old pattern".
- **Step 3, editor page clean** (2026-12-05): an opening; paragraphs in a reader's order;
  dates, owner tags and history dropped, the reasons kept; the root theme's warning lines and
  "white in light" left to its pages. For clear words: the code view's message for an attribute
  on a span says what can't be kept, not what to write; `node.attrs.class` holds the block tools'
  classes, the text tools' go on a span; "the Leave question", "default theme", "content-author
  surface", "picker controls", Save's three words said twice.
- **Step 3, to-do clean** (2026-12-05): dates, owner tags, versions and history dropped (a
  decision keeps "agreed" or "parked"); done items deleted (contrast on white, built; the code
  block's own view, gone; duplicates); words on a fill and a targeted line's contrast to the root
  theme's pages; the avatar's box in the reset added (owner). The guard's counts are all 0. For
  clear words: "chosen", "selected", "picked" and "targeted"; "stepped-aside box"; items led by
  code names.
- **The clean pass is done on every page.** Next: push with the owner's go-ahead; then the
  clear-words pass, starting with one list of terms for the owner to approve.
- **Clear words, the glossary** (2026-12-05): the terms list approved; a glossary reviewed (nine
  findings, checked) and agreed as data, as Kubernetes keeps one: each term defined once, or from
  the class and token data, linked once a section, checked by remark-validate-links and a lint
  rule for words of one meaning; its reader everyone who uses the docs. Built and tested (the
  rule proved on collapse.md: 18 first uses to link). Next: the clear-words pass, page by page.
- **Clear words, the overview done** (2026-12-05): 40 glossary links; its `sf-` line lists the
  real groups; lint on for it. Next: `vocabulary.md`, with "The clear-words agent's brief".
- **Clear words, vocabulary done** (2026-12-05): 28 glossary links; the test table's and kinds
  table's cells in plain words, from the class data's meanings. Loudness's "renaming stored
  content" reason dropped (no pages are stored; the rule numbers it anyway), its question added to
  the to-do's name patterns (owner). "Step" became "scale step" (owner),
  checked, covering class families (`depth-0..3`) too. Next: the next page in "The pages".
- **Clear words, cascade layers done** (2026-12-05): the layer table and tie rules in plain words
  and CSS's names (compound selector, specificity), checked against the generator. For the next
  clean: two reasons sit in running text ("as CSS ranks a scoped rule first", "So a theme that…").
- **Clear words, custom properties done** (2026-12-05): "Composition slots" is "Pair properties"
  (its citations follow); the pair row's "with reset" was untrue of the shadow colour; "a surface
  sets `--sf-padding` on itself" was the root theme's (depth 0 doesn't), now "a surface's padding
  reads it", the default left to the root theme's page; a link to tokens.md made a citation.
- **Clear words, tokens done** (2026-12-05): strength and opacity are alpha; an ink's uses made
  examples (the root theme's); `--sf-shadow-opacity` named as the exception to the naming rule
  (its rename is on the to-do). "The colour token whose value already gives the alpha" was untrue
  from the start (no colour token holds one): replaced by a rule for component authors, a class
  first, then a token named for its use, a range's step last (owner), on tokens.md for now. The
  class and token data's meanings say "text" for "words", all nine (owner).
- **Clear words, classes done** (2026-12-05): three untrue claims fixed (loudness "consistent
  with the rest of the numbered scales", headings run the other way; colour roles missing info; a
  boundary's "default is a themed border", the root theme's, now on its page). The glossary lint
  skips citations (owner). Left as written: divide's `> * + *` may be the root theme's selector;
  "the theme's neutral look".
- **Clear words, element markers done** (2026-12-05): no untrue claims; the to-do's quote of its
  opening follows. Kept: "on" for a switch (the switch's own word, and `sf-on-current`'s meaning).
- **Clear words, context and states done** (2026-12-05): "band" is "full-bleed box" in the class
  data's three examples, `sf-on-selected`'s meaning drops "chosen" and "picked"; "`sf-flush` opts
  out of the chrome-class padding default" was the root theme's, now "drops any padding the theme
  gives a surface". For side margins' pass: `sl-inset`'s meanings say "the line", not "inset line".
- **Clear words, high contrast done** (2026-12-05): no untrue claims; "let go" kept its meaning
  in the last sentence ("nothing else gets a rule there"), as "isn't drawn" would claim more.
- **Clear words, layout done** (2026-12-05): "shape" is "aspect ratio" and a picture's "fill" is
  "fit", in the class data and `require-picture-size`'s description too (as "words", owner);
  `sl-inset`'s meaning says "inset line". The hidden scrollbar on `sl-scroll-x` and a frame's
  arrows were the root theme's, now examples, the scrollbar added to the root theme's page.
- **Clear words, side margins done** (2026-12-05): "the line" is "the inset line", in the class
  data too; "band" is "full-bleed box". `sl-inset-line` "whatever the box's own width" was untrue
  (its padding is worked out from the full width), now said as the reason to use it on one.
- **Clear words, scroll areas done** (2026-12-05): "a surface's class" is "styles a box as a
  surface"; the caveat's "a stray shadow or a missing fade" was the root theme's look, now
  theme-neutral; the stop-at-the-end swipe is `sl-scroll-x`'s only (its code comment said every
  `sl-scroll-*`, fixed). Next: `placing-over.md`.
- **Docs on the site, by reader** (2026-12-09): /docs shows only the docs whose `for:` names an
  author group; the rest go to admins only, from the Function's own bundle. Its first deploy
  failed (Cloudflare's wrangler 3 can't bundle a JSON import's `with`); fixed by writing the docs
  as a JS module (`docs/hosting.md`, "Known issues").
- **Clear words, themes done** (2026-12-09): "activation class" is "theme class", "class
  definition overrides" its "own rules for classes". The API's errors still say "activation
  class", for the owner.
- **Clear words, placing over done** (2026-12-09): badge, overhang, overlay, direct child in the
  class data and `no-over-in-component`'s description too. "A margin of your own loses to the
  theme's" was untrue of an inline style's margin, now a component's.
- **Clear words, collapse done** (2026-12-09): the widths are breakpoints, in the class data too;
  "hide below md" means at or below md, as the CSS does (its code comment said "narrower");
  being a surface doesn't make a box a container, where "chrome boxes aren't" read as never.
- **Clear words, page format done** (2026-12-09): text styles, nested text styles, inline node,
  inline style, pair properties; the renamed sections' citations follow. The video default's
  marker is written by the editor, never kept as a setting.
- **Clear words, validator rules done** (2026-12-09): the approved terms reach the rules'
  descriptions and messages too; `no-collapse-straight-in-columns` says "no other container
  between", what it checks, where "straight in" read as a direct child.
- **Clear words, component blocks done** (2026-12-09): combinators, specificity,
  `display: contents`, container; "Rules are written for the page's HTML" and "Avoid containers of
  your own", their citations following.
- **Clear words, the root theme's page done** (2026-12-09): a box flush on three sides keeps its
  corners only as a side panel, as the seed does.
- **Clear words, root theme parts done** (2026-12-09): the glow is on every box at loudness 2 or
  3 that is current or selected, with a fill or not (its rule names only the loudness); the page,
  the glossary's Glow and the seed's comment follow.
- **Clear words, the editor page done** (2026-12-09): block tools' classes go on the block, text
  tools' on a span (it said all on the block); the glossary's Breadcrumbs (the top bar's second
  row) and Tools (a block or its text) follow. For the owner: the code view's messages still say
  "looks"; Save turns to the danger variant when a save fails, where the page says it keeps one
  quiet look.
- **Resume here** (2026-12-09): the eight spec and root-theme pages are done; the owner's calls
  on what they found:
    1. Done: collapse.md names the seven layouts that become containers in a name list, made
       from `COLLAPSE_HOSTS` by `pnpm docs:lists`; four more of its sentences said any layout and
       follow; component-blocks.md cites it instead of typing them. The list sits at the top
       level. Prettier is now 3.10.2: 3.6.2 moved a list in a list item further each run. 3.10.2
       settles in one, but with the item's text two spaces deeper than its comments (tab width
       4), so a list made inside an item would have to be written in that shape.
    2. Agreed, no change: the glow on a loud box with no fill stays; one rule, and the pages say it.
    3. Done: parts.md's Bridges "Reading" (a bridge is inherited; a theme built on the root theme
       sets the bridge with its property).
    4. Done: the API's three theme errors say "theme class"; code comments and test titles use
       the approved terms (91 files), where the old word had the term's meaning. Kept in other
       senses: "chrome" for the browser's or a whole look, "slot" for the toolbar's place,
       "picked" for a person choosing in a tool, "band" naming `WidthBand`. Rule ids and
       identifiers stay; `how-its-built.md` stays out of the pass.
    5. Done: `references.md` stays out with the to-do and `how-its-built.md` (owner);
       `docs/editor.md` had the pass (below).
       Then the owner's reorganisation (their plan, to come), before the examples session.
       Nothing pushed since `98d2126`: push with the owner's go-ahead.
