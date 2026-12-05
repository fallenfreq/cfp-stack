// From the root: node --test 'test/*.test.mjs'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { test } from 'node:test'

const RULES = new URL('../validator/rules/', import.meta.url)

// A rule's name is its entry's on the spec's page, whose list is made from the rules
// (test/docLists.test.mjs holds each on exactly one list).
test('each rule file holds one rule, each with its own name', async () => {
	const files = readdirSync(RULES).filter((file) => file.endsWith('.ts'))
	const rules = []
	for (const file of files) {
		const exported = Object.values(await import(new URL(file, RULES).href))
		rules.push(...exported.filter((value) => typeof value?.check === 'function'))
	}
	assert.equal(rules.length, files.length, 'a rule file without exactly one rule')
	const names = rules.map(({ name }) => name)
	assert.deepEqual(
		names.filter((name, index) => names.indexOf(name) !== index),
		[],
		'two rules share a name',
	)
})
