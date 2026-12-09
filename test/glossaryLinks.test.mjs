// From the root: node --test 'test/*.test.mjs'
import markdown from '@eslint/markdown'
import { RuleTester } from 'eslint'
import { dirname, relative } from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import rule from '../lint/glossaryLinks.mjs'
import { anchor } from './glossary.mjs'

RuleTester.describe = describe
RuleTester.it = it
RuleTester.itOnly = it.only

// The cases are written as a page in the glossary's own folder, so its links are `glossary.md#…`.
const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const filename = at('docs/README.md')
const TERMS = {
	container: 'Container',
	'container query': 'Container query',
	vocabulary: 'Vocabulary',
}
const href = (file, word) =>
	`${relative(dirname(file), at('docs/glossary.md'))}#${anchor(TERMS[word])}`
const tester = new RuleTester({ plugins: { markdown }, language: 'markdown/gfm' })
const valid = (code) => ({ code, filename })
const invalid = (code, words, file = filename) => ({
	code,
	filename: file,
	errors: words.map((word) => ({
		messageId: 'unlinked',
		data: { word, href: href(file, word) },
	})),
})

tester.run('glossary-links', rule, {
	valid: [
		valid('A [container](glossary.md#container) holds it; the container stays.'),
		valid('# The container\n\nNo use in its text.'),
		valid('**Container.** A bold lead holds no link.'),
		valid('Code holds none: `container` and\n\n```css\n.container {}\n```'),
		// An everyday word the glossary doesn't check.
		valid('The fill is bright.'),
		valid('<!-- begin rule list: a -->\n\n- **`a`**: a container.\n\n<!-- end rule list -->'),
		valid('<!-- begin class index -->\n\n- **`a`**: a container.\n\n<!-- end class index -->'),
		valid(
			'<!-- begin made class index -->\n\n- `a`, from `--b`: a container.\n\n<!-- end made class index -->',
		),
		valid('A [container query](glossary.md#container-query) is one word.'),
		// A citation holds no link: its doc's path and the sections it names, wrapped or not.
		valid('As changing-the-vocabulary.md, "Vocabulary governance" says.'),
		valid('As (changing-the-vocabulary.md,\n"Vocabulary governance") says.'),
	],
	invalid: [
		invalid('A container holds it.', ['container']),
		invalid('A [container](glossary.md#containers) holds it.', ['container']),
		// From a page in another folder, the same link misses the glossary.
		invalid(
			'A [container](glossary.md#container) from the wrong folder.',
			['container'],
			at('docs/design-system/essentials/responsive.md'),
		),
		// Each section a reader can be sent to links its own first use.
		invalid('A [container](glossary.md#container).\n\n## Next\n\nThe container again.', [
			'container',
		]),
		invalid('A [container](glossary.md#container).\n\n**Next.** The container again.', [
			'container',
		]),
		// A longer word is matched first, so "container query" isn't "container".
		invalid('A container query, then a container.', ['container query', 'container']),
		// A use after a citation still counts.
		invalid('As changing-the-vocabulary.md says, the vocabulary stays small.', ['vocabulary']),
	],
})
