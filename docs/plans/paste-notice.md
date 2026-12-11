# Plan: pasting says what the page can't keep

A paste from another page or app quietly drops what the page can't keep: a `<section>` around
blocks, a level 5 heading (it becomes a paragraph), an attribute such as `data-x` or `dir`, a
picture written into its address (`data:`). Nothing says so. The code view says so for the same
code, and stays open until it's fixed. This plan gives a paste the same check, said after the paste.
Deleted when done, as every plan is.

## What a person sees

Measured in Chrome on 2026-12-10 and 11, pasting with the clipboard's HTML.

| Pasted                                                                  | Today                                                       | After                                    |
| ----------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------- |
| A copy from this page, any part                                         | Goes in                                                     | The same; no notice                      |
| A `<section>` or plain `<div>` around blocks                            | The blocks go in, the box is dropped, nothing said          | The same, and a notice names the box     |
| A level 5 or 6 heading                                                  | Becomes a paragraph, nothing said                           | The same, and a notice names it          |
| An attribute the page doesn't keep (`data-x`, `title` on a line, `dir`) | Dropped, nothing said                                       | The same, and a notice names it          |
| A picture written into its address (`data:`)                            | Dropped, nothing said                                       | The same, and a notice names it          |
| A comment                                                               | Dropped, nothing said                                       | The same, and a notice names it          |
| `<b>`, `#000000`, a cell's `align`                                      | Written the page's way (bold, `rgb(0, 0, 0)`, `text-align`) | The same; no notice: nothing's lost      |
| A heading into a line holding text; lines into a line                   | Fitted to the place (below)                                 | The same; no notice                      |
| Anything into a code block                                              | Its plain text                                              | The same; no notice: the HTML isn't read |
| Anything over selected table cells                                      | Fitted into the cells                                       | The same; no notice (a limit, below)     |
| Paste as plain text (Cmd+Shift+V)                                       | Its plain text                                              | The same; no notice                      |

The notice comes after the paste; Cmd+Z takes the whole paste back.

## What the notice covers, and what it doesn't

A paste changes what it holds in three ways. The notice covers the first only.

1. **What the page can't keep anywhere.** The same content gives the same answer wherever it's
   pasted. The author can't see most of it go (an attribute, a box with no look of its own), so only
   a notice tells them. This is the code view's check, which the code view runs after refusing what
   the page can't read at all (`<section>`: "can't read").
2. **Written the page's way, meaning the same.** Nothing's lost. The code view doesn't count it
   either.
3. **Fitted to where it's pasted.** The author chose the place, and mostly sees the result there.
   ProseMirror documents its fitting only loosely (`replaceRange`: a fit "more in line with WYSIWYG
   expectations"); its code is the full description. Measured:

    | Pasted                                                          | Where                          | What happens                                                     |
    | --------------------------------------------------------------- | ------------------------------ | ---------------------------------------------------------------- |
    | Two lines                                                       | Inside a line                  | The line splits; the first joins its start, the last its end     |
    | A picture, a Card, a quote, a list, copied whole from this page | Inside a line, heading or item | The line splits around it; the block stays whole                 |
    | A quote's or list's lines from another app                      | Inside a line or heading       | The first and last join the text beside them, taking its kind    |
    | Lines from another app                                          | Inside a heading               | They become heading text                                         |
    | Text copied across a quote's end                                | Inside a line                  | The quote's cut last line joins the line's end, out of the quote |
    | Anything                                                        | Inside a code block            | Its plain text; pictures and formatting aren't in it             |

    Fitting can also lose what's pasted, out of sight (measured): a table pasted over fewer selected
    cells is cut to fit them, the rest gone, and over more it repeats (prosemirror-tables' paste,
    undocumented). ProseMirror's fitting also drops a block that fits nowhere (its code; not yet
    shown, step 1). Accepted limits, no notice, on the open-work list: telling what fitting dropped
    would mean working out ProseMirror's fitting again beside it, or comparing what was read with
    what landed. The fitting rules for copies from this page are already settled (the saved-page
    plan's step 9, in git).

## Decisions

Decided (owner, 2026-12-11):

- **After, not before.** The paste goes in, then the notice. Word and Office on the web paste first
  and offer Paste Options after; Google Docs and Notion never ask before a paste. A question before
  would interrupt the most common way content arrives, and warnings in this app never stop the
  person (a save never waits for them).
- **Bold added by a style isn't a loss.** A span with `font-weight: 700` gains Bold, which the Bold
  button can then take off. It looks the same, so no notice.
- **Drops from another app get the same notice**: they read the clipboard as a paste does, and paste
  and drop already go alike.
- **The notice is the quiet one**, starting "This paste lost …". The code view's message is the
  error colour and starts "The page can't keep"; a paste loses nothing the author put in on purpose.
- **The notice names what the check names**, on pastes from Google Docs and web pages too, though
  they'll often lose something unseen (a copy laid out as Docs writes it, not a real Docs copy, gave
  three problems, none visible). Pages are rarely made by pasting from them beyond a bit of text, so
  the notice isn't noise in daily use.

## How

One check of what the page can't keep, as the code view has today; each caller says what happens.

- **The check stays the code view's.** Given content, it says what the page can't keep. It knows
  nothing of the clipboard or the code view.
- **ProseMirror reads the clipboard, so the check reads what ProseMirror read.** Before reading,
  ProseMirror takes off the `<meta>` lines at the start, wraps a loose table part (a cell, a row) in
  a table, and writes a pasted `<style>`'s rules into each element's style. The editor can give
  ProseMirror the reader it uses for a paste; one that hands the check what it's given asks the
  library instead of listing the clipboard's ways again. It isn't asked in code. Plain text
  (Cmd+Shift+V, or a clipboard with no HTML) is asked, as lines ProseMirror writes in the page's own
  form, so the check finds nothing (measured, a link's text too).
- **What the clipboard adds is left out of the notice** (owner, 2026-12-11): marks a copy carries
  for the program reading it, not the author's. The check reads them like the rest, and the paste
  leaves out what it found lost in them. Taking them off what the check reads instead was set aside
  (third review): ProseMirror's reading looks at an element's neighbours, comments included (a line
  break at the end is skipped only with nothing after it), so taking one off could change the
  check's reading and, the two then differing, silence the notice. One list, each entry what it
  leaves out and whose it is, so another found later is one more entry. The list is the paste's: the
  check knows nothing of it. It starts with three. ProseMirror's own marker: every copy from this
  page carries `data-pm-slice` (how many blocks the copy cut into), which the check reads as an
  attribute the page can't keep (measured: every copy from the page would warn). Where ProseMirror
  steps inside the copy to read it (cells copied from a table), the marker is on a box the reader
  isn't given, and the check is given a table part (measured: a `<tbody>`, nothing found). And
  Windows' two comments around every copy (`<!--StartFragment-->`, `<!--EndFragment-->`; widely
  reported, not measurable here): without the entry, every paste on Windows would say it lost
  comments; a comment the author wrote is still named. And a whole document's header, as Word and
  others put a copy on the clipboard: `<meta>`, `<title>`, `<style>` and `<link>` (measured with one
  laid out as Word writes it, not a real Word copy: the check named each). The list goes by these
  four tags wherever they are: read into the page, a document's header isn't a header any more.
  ProseMirror passes over them, `<title>` and `<style>` by a list of its own it doesn't share,
  `<meta>` and `<link>` as empty and matched by no rule; a pasted `<style>`'s rules it has already
  written into each element's style, which the check judges. Accepted limit (owner, 2026-12-11): a
  real Word copy, not measured here, is known to carry Word's own markup too (comments such as
  `<!--[if gte mso 9]>`, `<![if !supportLists]>` in lists, empty `<o:p>`), which the notice would
  name; a real copy is measured, then each kind is one more entry.
- **Only what went in.** ProseMirror reads the HTML before anything handles the paste, and a handler
  can put in something else, or nothing is read at all (measured): a copy from VS Code goes in as a
  code block from its plain text, a web address over selected text makes it a link, and in a code
  block no HTML is read. So: what was read is cleared when a paste or drop starts, noted as
  ProseMirror reads, and shown only with the change that follows if it's marked as a paste or drop
  (`uiEvent`), as ProseMirror's own and the app's copy-and-paste mark theirs. Accepted limits, no
  notice: the VS Code code block, a link over selected text, a table pasted into a cell, and
  anything pasted over selected cells, which prosemirror-tables fits into them (third review, read
  in its code); it marks its change as neither.
- **What ProseMirror skips on purpose isn't lost** (new: the code view refuses an element it can't
  read before the check runs, so the check never judged one). ProseMirror's paste skips a line break
  at the end (every Chrome copy from a web page ends with one, measured); it does so through the
  reading setting it hands the reader, which the check wraps to note what it skipped. Comments are
  lost and named, as in the code view: no rule of their own for a paste, and keeping them (an idea
  for later) would keep them in both.
- **A box whose words were kept is named by its tag** (new): `<font face="Arial">font words</font>`
  was named whole, as if the words went; they're kept. It's named as `<font face="Arial">`. The
  check is shared, so the code view's messages for a box it can read but not keep (bold in a code
  block) may change too: which ones is measured before building.
- **The check reads as the paste reads** (owner, 2026-12-11). It read a whole page where the paste
  reads a piece, in no place: a rule of the page's that depends on where an element sits, or loose
  text taking the kind of the line it lands in (lines from another app into a heading become heading
  text), would make it answer for a reading the paste never made. So the paste's reader hands the
  check the reading settings ProseMirror hands it, as they come, none set by hand (spaces are kept
  only for plain text and copies from this page: ProseMirror decides), with two changes: its
  trailing line break setting wrapped to note what it skipped (above), and where the paste lands
  rebuilt in the check's terms (the page copied into the check's copy of the schema, then the same
  place in it). The code view gives none, and it reads a whole page as now.
- **The check speaks only when it agrees** (owner, 2026-12-11). ProseMirror's reading always goes
  in; the check reads beside it, and the two are compared with ProseMirror's own tools, as the trial
  did: the check's reading, its setting for where each part came from taken off, made again in the
  page's schema (`Slice.fromJSON`, which joins text the setting kept apart, as two `<b>`s side by
  side), and asked if it equals ProseMirror's (`eq`: content and open depths). Compared part by
  part, or as written out, they differ on common pastes from other apps. What's compared is what the
  reader returns, before ProseMirror fits it to the place (which adds wrappers; what fitting drops
  is the accepted limit). The same: the notice shows. Different, or the check fails: no notice, the
  paste untouched, and a warning in the console naming what differed. So the check never changes or
  stops a paste, and never speaks of a reading that isn't what went in. Measured 2026-12-11, a trial
  in the paste in Chrome: 20 kinds of content from outside into 15 places (headings, lines, quotes,
  cells, checklist items, components): 300 of 300 the same; 76 copies from the page (stretches short
  and long, whole blocks, cells) into 10 places: 760 of 760. Time beside ProseMirror's: under 2 ms
  for a usual paste; the whole test page pasted, 3 ms more for the reading and 7–15 ms for the
  check; a short paste into a page ten times its size, 3 ms. Putting the check's reading in instead
  of ProseMirror's was set aside: a difference would change what's pasted, unseen. A mismatch
  reaching us is the client's known issue (problems in the browser never reach us).
- **The check is given a copy.** To learn what the page's rules read, it changes the elements it's
  given (their attribute reading). The paste gives it an exact copy of what ProseMirror read, so
  ProseMirror's own input is never touched. The check takes elements; the code view turns its code
  into elements itself.
- **The check returns what was lost, not a sentence**: each thing with the element, attribute or
  comment it's about, which the paste's list goes by. The code view words it as today, with its
  advice for code ("Put the looks on one span"); the paste's notice, "This paste lost …", without
  it. The paste's reader only adds the check, handing the reading to the reader ProseMirror would
  otherwise use.

## Steps

1. **What's still unmeasured**: a block that fits nowhere where it's pasted (dropped by
   ProseMirror's fitting?); which code-view messages change by naming a box by its tag.
2. **The checks, failing first**, as a person pastes or drops: a paste or drop event holding the
   clipboard's HTML, so the whole path runs, its start included (ProseMirror's `pasteHTML` skips the
   event). Each "After" row above, a copy from this page (any part, cells included) with no notice;
   a heading into a line, no notice; Cmd+Z takes the paste back; the code view refuses as before. A
   Chrome copy from a web page, its trailing line break, gives no notice for it; a copy from this
   page wrapped in Windows' two comments, none; one with a comment of its own names it; a Chrome
   copy from a web page, its trailing line break straight before Windows' closing comment, the
   notice as without them. Lines from another app into a heading: no notice. The two readings agree:
   the trial's pastes ("The trial's pastes", below), each into each kind of place, kept as a check
   that fails naming any that differ. At the paste's reader, as no person can bring them about: the
   reader built with the check handed to it, so a test hands it one that reads differently, or one
   that fails: the paste is ProseMirror's reading, with no notice and a console warning. No notice
   left over: a paste into a code block, or a block dragged within the page, straight after a paste
   from outside. No notice where what was read isn't what went in: a web address over selected text,
   a heading with an attribute the page can't keep over selected cells, VS Code's copy. No notice
   for plain text pasted inside a link. A copy written as a whole document (as Word writes it) names
   what's really lost, not its header (`<meta>`, `<title>`, `<style>`). A drop from another app
   gives the paste's notice. The code view still refuses `<section>` as "can't read".
3. **Build** (How, above).
4. **A review** by a separate agent, then commit.

## The trial's pastes

Kept here for step 2's agreement check, which becomes their home. From outside, each with the
clipboard's HTML as written:

```text
<section><p>a</p><p>b</p></section>
<div>t1</div><div>t2</div><div>t3</div>
<h5>Five</h5>
<p data-x="1" dir="rtl" title="t">attr</p>
<img src="data:image/png;base64,iVBOR">
<!--c--><p>after comment</p>
<p><b>bold</b> <span style="color:#000000">c</span></p><table><tr><td align="center">x</td></tr></table>
<meta charset="utf-8"><p style="box-sizing: border-box; color: rgb(0, 0, 0); font-family: Arial; font-size: 16px">First line of text</p><br class="Apple-interchange-newline">
<html><head><meta name="Generator" content="Microsoft Word"><title>t</title><style>p.MsoNormal{margin:0}</style></head><body><!--StartFragment--><p class="MsoNormal">Word <b>bold</b></p><!--EndFragment--></body></html>
<font face="Arial">font words</font>
<ul><li>one</li><li>two</li></ul>
<blockquote><p>q1</p><p>q2</p></blockquote>
<h2>Head</h2>
<span>just text</span>
<table><tr><th>h</th></tr><tr><td>c</td></tr></table>
<b><i>bi</i></b> <a href="mailto:a@b.test">ln</a> <code>c</code> <b><code>bc</code></b>
<span style="color:red"><span style="font-size:20px">x</span></span>
<pre><code>let x</code></pre>
<p>a<br>b<br></p><br>
<ul data-type="taskList"><li data-type="taskItem" data-checked="true"><p>done</p></li></ul>
```

From the page (`/editor?seed=tests`), copied with a copy event: 40 stretches from random places
(half up to 60 positions long, half up to 1,500), each from where the last left off in the same
random sequence (`seed = seed * 16807 % 2147483647`, from 7, over 2147483647: a stretch starts at
that times the page's size and runs one more than that times its most), each block that isn't a line
selected whole, and in each of the first three tables all its cells and one cell. Into, after the
first character of the first line of each kind in each kind of block holding it (a heading or a
line; at the top level, in a quote, a plain box, a table cell, a checklist item, each component)
whose text is longer than three: fourteen places on the test page, found by walking it, so a new
kind of place is in the check once the test page has it. In the trial outside pastes went into
fourteen and one more, copies from the page into ten; the check puts every paste into every place.

Found on the way, on the open-work list ("Editor"): a table pasted into a cell writes over the
cells, and over selected cells is cut or repeated to fit; a picture pasted into a code block goes
without a word.
