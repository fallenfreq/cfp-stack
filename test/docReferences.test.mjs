// From the root: node --test 'test/*.test.mjs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { beforeContents, CITATION, citedDoc, isPublicDoc, sectionNames } from '../shared/docs.ts'
import { markdownFiles } from './themeDocs.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const TEXT = /\.(md|ts|vue|mjs|cjs|js|css|html|sql|toml|example|json|ya?ml)$/

// The docs a text names, each with the sections quoted after it. A comment's or a paragraph's
// line break is a space, so a citation can wrap.
function citations(text) {
	const flat = text.replace(/[ \t]*\n[ \t]*(?:\/\/|--|#+|\*(?!\*)|>)?[ \t]*/g, ' ')
	return [...flat.matchAll(CITATION)].map(([, path, quoted]) => ({
		path,
		names: [...quoted.matchAll(/"([^"]+)"/g)].map(([, name]) => name),
	}))
}

test('every doc cited is there, and so is each section it names', () => {
	const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
		cwd: ROOT,
		encoding: 'utf8',
	})
		.split('\n')
		.filter((file) => TEXT.test(file) && file !== 'pnpm-lock.yaml' && existsSync(ROOT + file))
	const docs = markdownFiles(ROOT)
	const sections = new Map()
	const broken = []
	for (const file of files) {
		for (const { path, names } of citations(readFileSync(ROOT + file, 'utf8'))) {
			const doc = citedDoc(file, path, docs)
			if (!doc) {
				broken.push(`${file}: ${path}`)
				continue
			}
			if (!sections.has(doc))
				sections.set(doc, sectionNames(readFileSync(ROOT + doc, 'utf8')))
			for (const name of names)
				if (!sections.get(doc).has(name)) broken.push(`${file}: ${path}, "${name}"`)
		}
	}
	assert.deepEqual(broken, [])
})

// A public reader is never sent to a page they can't open: a public doc, and the glossary, cite
// only public docs and the glossary.
test('a public doc cites only what everyone can open', () => {
	const docs = markdownFiles(ROOT)
	const isOpen = (doc) =>
		doc === 'docs/glossary.md' || isPublicDoc(readFileSync(ROOT + doc, 'utf8'))
	// The Introduction's contents list every doc; the site shows each reader only those they can open.
	const readable = (file) => {
		const source = readFileSync(ROOT + file, 'utf8')
		return file === 'docs/design-system/README.md' ? beforeContents(source) : source
	}
	const closed = []
	for (const file of docs.filter(isOpen))
		for (const { path } of citations(readable(file))) {
			const doc = citedDoc(file, path, docs)
			if (doc && !isOpen(doc)) closed.push(`${file}: ${path}`)
		}
	assert.deepEqual(closed, [])
})

// docs/README.md's table of the docs is typed by hand, so a doc added to docs/ must be added to it
// (bar the README itself). A path in the table that isn't a doc fails the test above.
test("docs/README.md's table names every doc in docs/", () => {
	const readme = readFileSync(ROOT + 'docs/README.md', 'utf8')
	const table = readme.slice(
		readme.indexOf('\n## The docs\n'),
		readme.indexOf('\n## Where things go\n'),
	)
	const docs = readdirSync(ROOT + 'docs').filter(
		(file) => file.endsWith('.md') && file !== 'README.md',
	)
	assert.deepEqual(
		docs.filter((doc) => !table.includes('`docs/' + doc + '`')),
		[],
		"a doc missing from docs/README.md's table",
	)
})

// The examples below are citations too, so they name real sections.
test('a citation can wrap, name several sections or none', () => {
	assert.deepEqual(
		citations(`// (docs/README.md, "The docs", "Where
			// things go"), \`docs/README.md\` "Citing a doc", CLAUDE.md.`),
		[
			{ path: 'docs/README.md', names: ['The docs', 'Where things go'] },
			{ path: 'docs/README.md', names: ['Citing a doc'] },
			{ path: 'CLAUDE.md', names: [] },
		],
	)
})

test("a URL, a glob or a placeholder isn't a citation, and a quoted path names no section", () => {
	assert.deepEqual(citations('https://example.com/a.md, **/*.md, docs/<topic>.md'), [])
	assert.deepEqual(citations('<a href="docs/README.md">Docs</a> <b class="x">'), [
		{ path: 'docs/README.md', names: [] },
	])
})

test('a section is named by its heading or a bold lead', () => {
	const names = sectionNames(
		[
			'## Zitadel (the `current` provider)',
			'- **Migrations** are',
			'5. **A step.** Text',
			'- [ ] **An item**: text',
			'```',
			'# Code',
			'```',
		].join('\n'),
	)
	assert.deepEqual([...names].sort(), [
		'A step',
		'An item',
		'Migrations',
		'Zitadel',
		'Zitadel (the current provider)',
	])
})
