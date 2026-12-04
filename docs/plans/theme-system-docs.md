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
| Lists of classes written out by hand, again               | Tables made from the class list the database is seeded from (step 2)         |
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

## Later, one at a time

Each its own session and sign-off:

2. **Reference from data.** The class list in `seed.ts` (`VOCABULARY`) already has a meaning on
   each class, differing from the spec's ("cards, wells" against "cards, wells, bars"): they're
   reconciled and the meaning made required by its type. The `--sf-*` tokens get one list in the
   W3C design tokens format, which a theme editor can read later; `seed.ts`'s `ROOT_TOKENS`
   reads its names from it or is checked against it both ways, never a third hand-kept list.
   Each validator rule keeps its description in its code; its entry stays a bold lead under its
   name, which `test/validatorRules.test.mjs` and citations read. The pages' tables are made from
   them, and a check fails if a table is stale, a name has no entry or a page names one that
   doesn't exist. The root theme's looks in today's lists (a token's "root theme: light 0.16",
   `sf-scrim`'s "darkening + blur") go to the root theme's pages first, not into a meaning.
3. **Clean each page.** Split the mixed paragraphs on the list; reasons as notes under their
   rules; names, dates and "used to" out (the commits keep them); how-it's-built lines into code
   comments. Then each page reads well on its own: it opens by saying what it covers, goes in a
   sensible order, and makes sense without the old file around it (no "above" or "below" that
   leaned on text now elsewhere).
4. **Guides per role** where a page's role parts outgrow it (component authors' first: Writing a
   component block).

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
  and doc lists checked both ways. Next: step 2.
