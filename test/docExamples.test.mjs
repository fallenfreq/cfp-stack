// From the root: node --test 'test/*.test.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { checkExample } from '../validator/test/checkExample.mjs'
import { listed, loadSpec, pages } from './themeDocs.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const SPEC = await loadSpec(ROOT)

// Which rules read elements and which read CSS: the rules page's two lists say, in that order.
const [elementNames, cssNames] = listed(
	readFileSync(ROOT + 'docs/design-system/reference/validator-rules.md', 'utf8'),
	'rule',
)
const rulesNamed = (names) => names.map((name) => SPEC.rules.find((rule) => rule.name === name))

// A docs example is a fenced `html` block. One that shows what not to do is fenced
// `html incorrect`, as ESLint marks its rule docs' examples.
const EXAMPLE = /^```html( incorrect)?\n([\s\S]*?)^```$/gm

function examples(markdown) {
	return [...markdown.matchAll(EXAMPLE)].map((found) => ({
		incorrect: Boolean(found[1]),
		html: found[2],
		line: markdown.slice(0, found.index).split('\n').length,
	}))
}

test('the rules page lists element rules, then CSS rules, each a rule that exists', () => {
	assert.ok(elementNames?.length && cssNames?.length)
	assert.ok([...rulesNamed(elementNames), ...rulesNamed(cssNames)].every(Boolean))
})

test('a docs example is a fenced html block, and one marked incorrect says so', () => {
	const markdown = '# A page\n\n```html\n<p>One</p>\n```\n\n```html incorrect\n<p>Two</p>\n```\n'
	assert.deepEqual(examples(markdown), [
		{ incorrect: false, html: '<p>One</p>\n', line: 3 },
		{ incorrect: true, html: '<p>Two</p>\n', line: 7 },
	])
})

test("an example's HTML meets the element rules, and each element's own style the CSS rules", () => {
	const html =
		'<div class="sl-inset"><div class="sl-center sl-bleed"><p style="color: red">x</p></div></div>'
	assert.deepEqual(checkExample(html, rulesNamed(elementNames), rulesNamed(cssNames)), [
		'no-bleeding-center',
		'prefer-theme-color',
	])
})

// The validator holds the docs' examples to the rules they explain, so an example can't drift
// from them: one breaks no rule, and one marked incorrect breaks at least one.
test("every docs example keeps the validator's rules, and every incorrect one breaks one", () => {
	const wrong = []
	for (const page of pages(ROOT))
		for (const { incorrect, html, line } of examples(readFileSync(ROOT + page, 'utf8'))) {
			const broken = checkExample(html, rulesNamed(elementNames), rulesNamed(cssNames))
			if (incorrect && !broken.length)
				wrong.push(`${page}:${line}: marked incorrect, breaks no rule`)
			if (!incorrect && broken.length)
				wrong.push(`${page}:${line}: breaks ${broken.join(', ')}`)
		}
	assert.deepEqual(wrong, [])
})
