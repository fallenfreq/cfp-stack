import { notify } from '@/services/toast'
import { cantKeep, type Lost } from '@/utils/editor/cantKeep'
import { DOMParser, type ParseOptions, type Schema, type Slice } from '@tiptap/pm/model'
import { Plugin } from '@tiptap/pm/state'
import { Extension } from '@tiptap/vue-3'

// A paste or drop from another page or app says what the page couldn't keep, once it's in
// (docs/editor.md, "A paste says what it lost"): the code view's check, read beside ProseMirror's
// own reading of the clipboard.

// What a copy carries for the program reading it, not the author's: left out of the notice. Each
// entry is what it leaves out, and whose it is.
const addedByClipboard: ((lost: Lost) => boolean)[] = [
	// ProseMirror's, on every copy from this page: how many blocks the copy cut into.
	({ attribute }) => attribute === 'data-pm-slice',
	// Windows', around every copy.
	({ about }) => about instanceof Comment && /^(Start|End)Fragment$/.test(about.data),
	// A whole document's header, as Word and others put a copy on the clipboard, wherever it is:
	// read into the page, it's a header no more. ProseMirror passes over these, having written a
	// `<style>`'s rules into each element's style, which the check judges.
	({ about, attribute }) =>
		about instanceof Element
		&& attribute === undefined
		&& ['meta', 'title', 'style', 'link'].includes(about.localName),
]

/**
 * ProseMirror's reader for a paste or drop, the check reading a copy of what it's given beside it.
 * ProseMirror's reading always goes in. The check's, made again in the page's schema, must equal
 * it for what the check found to be noted: then it's what went in. Otherwise, or if the check
 * fails, nothing's noted and the console says why.
 */
class PasteReader extends DOMParser {
	// Set once; a check of the notice swaps it for one that reads differently, or fails.
	check = cantKeep
	readonly noted: (lost: Lost[]) => void

	constructor(schema: Schema, noted: (lost: Lost[]) => void) {
		super(schema, DOMParser.fromSchema(schema).rules)
		this.noted = noted
	}

	override parseSlice(dom: Node, options: ParseOptions = {}): Slice {
		const slice = super.parseSlice(dom, options)
		try {
			const copy = dom.cloneNode(true)
			if (!(copy instanceof Element)) return slice
			const { lost, read } = this.check(this.schema, copy, options)
			if (read.eq(slice))
				this.noted(lost.filter((one) => !addedByClipboard.some((added) => added(one))))
			else
				console.warn(
					`The paste notice's check read this paste differently, so says nothing. ProseMirror: ${JSON.stringify(slice.toJSON())} The check: ${JSON.stringify(read.toJSON())}`,
				)
		} catch (error) {
			console.warn("The paste notice's check failed, so says nothing.", error)
		}
		return slice
	}
}

// What the page couldn't keep, said: the first thing, and how many more.
const say = (lost: Lost[]) => {
	const [first] = lost
	if (!first) return
	const more = lost.length - 1
	notify({
		variant: 'info',
		message: `This paste lost ${first.what}${more ? ` (and ${more} more)` : ''}.`,
	})
}

/**
 * What a paste or drop reads is noted, and said with the change marked as a paste or drop
 * (`uiEvent`), as ProseMirror's own and copyAndPaste.ts mark theirs. A handler can put in
 * something else, or nothing is read (in code), so a change marked otherwise clears it unsaid: a
 * VS Code copy made a code block, a web address over text made a link, a table pasted into a cell
 * or anything over selected cells (prosemirror-tables). A paste or drop that put nothing in, all
 * of it lost (a picture written into its address), makes no change, or none that changes the
 * page: what it read is said once it's over. So nothing read outlives its paste or drop.
 */
export const PasteNotice = Extension.create<Record<string, never>, { read: Lost[] | null }>({
	name: 'pasteNotice',
	addStorage: () => ({ read: null }),

	addProseMirrorPlugins() {
		const { storage } = this
		// ProseMirror reads and puts it in within the event, so still waiting after it, it put
		// nothing in.
		const ends = () => {
			queueMicrotask(() => {
				const { read } = storage
				storage.read = null
				if (read) say(read)
			})
			return false
		}
		return [
			new Plugin({
				props: {
					clipboardParser: new PasteReader(this.editor.schema, (lost) => {
						storage.read = lost
					}),
					handleDOMEvents: { paste: ends, drop: ends },
				},
			}),
		]
	},

	onTransaction({ transaction }) {
		const { read } = this.storage
		if (!read || !transaction.docChanged) return
		this.storage.read = null
		const uiEvent: unknown = transaction.getMeta('uiEvent')
		if (uiEvent === 'paste' || uiEvent === 'drop') say(read)
	},
})
