// From the root: node --test 'test/*.test.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { checkPage, listed, loadSpec, makeLists, pages } from './themeDocs.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const SPEC = await loadSpec(ROOT)

// Each page's lists are checked with the page (themeDocs.test.mjs); this is the one check across
// pages, so a class or token can't be missed or explained twice.
for (const [kind, entries] of [
	['class', SPEC.classes],
	['token', SPEC.tokens],
])
	test(`each ${kind} is on exactly one ${kind} list`, () => {
		const all = pages(ROOT).flatMap((page) =>
			listed(readFileSync(ROOT + page, 'utf8'), kind).flat(),
		)
		assert.deepEqual(
			entries
				.map((entry) => entry.name)
				.filter((name) => all.filter((other) => other === name).length !== 1),
			[],
			`a ${kind} on no list, or on more than one`,
		)
	})

const page = (kind, list) =>
	`---\nkind: spec\nfor: [theme]\n---\n<!-- begin ${kind} list: ${list} -->\n\n${'```text\n```'}\n\n<!-- end ${kind} list -->\n`
const block = (made) =>
	made.slice(made.indexOf('```text\n') + 8, made.lastIndexOf('\n```')).split('\n')

test("a list is made from the data: each meaning in a column, wrapped, and what's out of date fails", () => {
	const spec = {
		classes: [
			{ name: 'sf-a', kind: 'bundle', description: 'One' },
			{
				name: 'sf-long',
				kind: 'bundle',
				description: 'word '.repeat(30).trim(),
				examples: ['x', 'y'],
			},
		],
		tokens: [],
	}
	const { made } = makeLists(page('class', 'sf-long sf-a'), spec)
	assert.deepEqual(block(made), [
		'sf-long   ' + 'word '.repeat(18).trim(),
		'          ' + 'word '.repeat(12).trim(),
		'          e.g. x, y',
		'sf-a      One',
	])
	assert.ok(block(made).every((line) => line.length <= 100))
	assert.deepEqual(checkPage('a page', made, spec), [])
	assert.deepEqual(checkPage('a page', page('class', 'sf-long sf-a'), spec), [
		"a page: a list isn't as the data makes it: run pnpm docs:lists",
	])
	assert.deepEqual(checkPage('a page', page('class', 'sf-none'), spec), [
		"a page: a class list names sf-none, which shared/vocabulary.ts hasn't",
	])
})

test("a token list gives a range's steps and the classes a token makes under its meaning", () => {
	const spec = {
		classes: [],
		tokens: [
			{ name: '--sf-a-*', description: 'A range', steps: ['1', '2'], classes: ['sf-a-*'] },
			{ name: '--sf-b', description: 'One value', classes: [] },
		],
	}
	const { made } = makeLists(page('token', '--sf-a-* --sf-b'), spec)
	assert.deepEqual(block(made), [
		'--sf-a-*   A range',
		'           steps: 1, 2',
		'           classes: sf-a-*',
		'--sf-b     One value',
	])
	assert.deepEqual(checkPage('a page', page('token', '--sf-c'), spec), [
		"a page: a token list names --sf-c, which shared/tokens.ts hasn't",
	])
})
