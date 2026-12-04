// From the root: node --test 'test/*.test.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { checkPage, COUNTS, frontMatter, loadClasses, pages } from './themeDocs.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const CLASSES = await loadClasses(ROOT)

test("each theme system page says its kind and readers, and holds no more than it's kept to", () => {
	const all = pages(ROOT)
	assert.deepEqual(
		all.flatMap((page) => checkPage(page, readFileSync(ROOT + page, 'utf8'), CLASSES)),
		[],
	)
	assert.deepEqual(
		Object.keys(COUNTS).filter((page) => !all.includes(page)),
		[],
		'a count for a page that has gone',
	)
})

// The list of pages is typed by hand, so a page added or moved must be added to it. A name in the
// list that isn't a page fails the citation check (docReferences.test.mjs).
test("the theme system's README lists every page", () => {
	const readme = readFileSync(ROOT + 'docs/theme-system/README.md', 'utf8')
	const list = readme.slice(readme.indexOf('\n## The pages\n'))
	assert.deepEqual(
		pages(ROOT).filter(
			(page) =>
				page !== 'docs/theme-system/README.md'
				&& !list.includes('`' + page.replace('docs/theme-system/', '') + '`')
				&& !list.includes('`' + page + '`'),
		),
		[],
		"a page missing from docs/theme-system/README.md's list",
	)
})

test('front matter is refused without a known kind and readers', () => {
	assert.deepEqual(frontMatter('---\nkind: spec\nfor: [theme, content]\n---\n# A').problems, [])
	assert.equal(frontMatter('# A').problems.length, 1)
	assert.equal(frontMatter('---\nkind: guide\nfor: [theme]\n---\n').problems.length, 1)
	assert.equal(frontMatter('---\nkind: spec\nfor: [everyone]\n---\n').problems.length, 1)
	assert.equal(frontMatter('---\nkind: spec\nfor: []\n---\n').problems.length, 1)
	assert.equal(frontMatter('---\nkind: spec\nfor: [theme]\ntitle: A\n---\n').problems.length, 1)
})

test('history counts on every kind of page; code files and parts on the spec only', () => {
	const page = (kind) => `---\nkind: ${kind}\nfor: [theme]\n---\n`
	const text = '(owner, 2026-12-04) `seed.ts` `--sfx-fill-color` `--sfx-line-width` `--sfx-*`'
	assert.deepEqual(checkPage('a new page', page('spec') + text, CLASSES), [
		'a new page: 1 of a date: history goes to commits, more than the 0 kept',
		'a new page: 1 of "(owner": who decided goes to commits, more than the 0 kept',
		"a new page: 1 of a code file's name: which file does it is how-its-built.md's, more than the 0 kept",
		"a new page: 1 of an --sfx- part the app doesn't read: the root theme's (root-theme/) or the fixed CSS's, more than the 0 kept",
	])
	assert.equal(checkPage('a new page', page('root-theme') + text, CLASSES).length, 2)
})
