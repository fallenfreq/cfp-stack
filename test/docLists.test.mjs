// From the root: node --test 'test/*.test.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { checkPage, classLists, listedClasses, loadClasses, pages } from './themeDocs.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const CLASSES = await loadClasses(ROOT)

// Each page's lists are checked with the page (themeDocs.test.mjs); this is the one check across
// pages, so a class can't be missed or explained twice.
test('each class is on exactly one class list', () => {
	const listed = pages(ROOT).flatMap((page) =>
		listedClasses(readFileSync(ROOT + page, 'utf8')).flat(),
	)
	assert.deepEqual(
		CLASSES.map((entry) => entry.name).filter(
			(name) => listed.filter((other) => other === name).length !== 1,
		),
		[],
		'a class on no list, or on more than one',
	)
})

const page = (list) =>
	`---\nkind: spec\nfor: [theme]\n---\n<!-- begin class list: ${list} -->\n\n${'```text\n```'}\n\n<!-- end class list -->\n`

test("a list is made from the data: each meaning in a column, wrapped, and what's out of date fails", () => {
	const classes = [
		{ name: 'sf-a', kind: 'bundle', description: 'One' },
		{
			name: 'sf-long',
			kind: 'bundle',
			description: 'word '.repeat(30).trim(),
			examples: ['x', 'y'],
		},
	]
	const { made } = classLists(page('sf-long sf-a'), classes)
	const block = made.slice(made.indexOf('```text\n') + 8, made.lastIndexOf('\n```'))
	assert.deepEqual(block.split('\n'), [
		'sf-long   ' + 'word '.repeat(18).trim(),
		'          ' + 'word '.repeat(12).trim(),
		'          e.g. x, y',
		'sf-a      One',
	])
	assert.ok(block.split('\n').every((line) => line.length <= 100))
	assert.deepEqual(checkPage('a page', made, classes), [])
	assert.deepEqual(checkPage('a page', page('sf-long sf-a'), classes), [
		"a page: a class list isn't as the data makes it: run pnpm docs:lists",
	])
	assert.deepEqual(checkPage('a page', page('sf-none'), classes), [
		"a page: a class list names sf-none, which shared/vocabulary.ts hasn't",
	])
})
