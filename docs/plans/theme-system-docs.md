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
`sf-fg_primary`), which `classes.md` shows as examples (2b).

**Checks:** `pnpm typecheck --all` and `pnpm test`; the stylesheet the generator makes is the same
byte for byte before and after (meanings don't reach the CSS, and the move mustn't change a
class's kind or order); the migration applied locally and the vocabulary's rows and the junction's counted before and after.
Live: `pnpm migrate:push:api`, as `docs/database.md`, "Applying a migration on live", says, with the owner's go-ahead.

## Later, one at a time

Each its own session and sign-off:

2. **Reference from data, the rest.** 2b: the `--sf-*` tokens get one list in the W3C design
   tokens format, which a theme editor can read later; `seed.ts`'s `ROOT_TOKENS` reads its names
   from it or is checked against it both ways, never a third hand-kept list. The format writes
   colours and references its own way, not as `242 234 255` and `var(--sf-primary-4)`, so
   storing or translating them is a decision for that session. The token lists' root-theme looks
   ("root theme: light 0.16") come out, as the classes' did. 2c: each validator rule keeps its
   description in its code; its entry stays a bold lead under its name, which
   `test/validatorRules.test.mjs` and citations read. Each made with 2a's lists and check.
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
  and doc lists checked both ways.
- **Step 2a, planned** (2026-12-04): the 121 meanings agreed kind by kind;
  a plan review's twelve findings checked: the mechanical ones fixed in the plan; the disabled
  pair's meanings rethought with the owner (each says what it's for, so no exception and nothing
  to merge); the unread description column to go; the variants rule's example without a
  theme's colours.
- **Step 2a, built** (2026-12-04): the class data in `shared/vocabulary.ts`, the 15 lists and two
  new ones made from it, the description column dropped (applied locally; live waits for the
  push, as old code reads it). The vocabulary rows, the junction and the stylesheet are the same
  as before. Next: step 2b.
