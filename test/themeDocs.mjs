// The theme system's pages: each says its kind and its readers, what doesn't belong on a page of
// its kind is counted, so it can only go down (docs/README.md, "The theme system's docs"), and its
// class, token and rule lists are as the spec's data makes them. The tests check every page; the Claude hook checks
// the page just edited (.claude/hooks/).
import { readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { pathToFileURL } from 'node:url'

export const KINDS = ['spec', 'root-theme', 'app', 'built', 'open-work', 'references']
export const READERS = ['theme', 'component', 'content', 'maintainers']

// Whether a path, from the repo's root, is a page these checks hold.
export const isPage = (path) =>
	(path.startsWith('docs/theme-system/') && path.endsWith('.md')) || path === 'docs/editor.md'

export function pages(root) {
	const folder = join(root, 'docs/theme-system')
	const found = readdirSync(folder, { recursive: true, encoding: 'utf8' })
		.filter((file) => file.endsWith('.md'))
		.map((file) => relative(root, join(folder, file)))
	return [...found, 'docs/editor.md'].sort()
}

// The front matter's kind and readers, or what's wrong with it. Only `kind:` and `for:`.
export function frontMatter(text) {
	const block = /^---\n([\s\S]*?)\n---\n/.exec(text)
	if (!block) return { problems: ['no front matter: start with ---, kind: and for:, then ---'] }
	const problems = []
	const fields = {}
	for (const line of block[1].split('\n')) {
		const field = /^(\w+): (.+)$/.exec(line)
		if (!field || !['kind', 'for'].includes(field[1]))
			problems.push(`front matter line "${line}"`)
		else fields[field[1]] = field[2]
	}
	const kind = fields.kind
	if (!KINDS.includes(kind)) problems.push(`kind: "${kind ?? ''}" is none of ${KINDS.join(', ')}`)
	const list = /^\[(.*)\]$/.exec(fields.for ?? '')
	const readers = list ? list[1].split(',').map((reader) => reader.trim()) : []
	if (!readers.length || readers.some((reader) => !READERS.includes(reader)))
		problems.push(`for: a list of ${READERS.join(', ')}, as [theme, component]`)
	return { kind, readers, problems }
}

// What doesn't belong, by kind. History goes to commits whatever the kind. A spec page names no
// code file, and no `--sfx-` part but the three the app's own code reads from any root theme;
// `--sfx-*`, the prefix itself, is no part.
const PATTERNS = {
	dates: { kinds: KINDS, find: /\b20\d\d-\d\d-\d\d\b/g, why: 'a date: history goes to commits' },
	owner: { kinds: KINDS, find: /\(owner\b/g, why: '"(owner": who decided goes to commits' },
	files: {
		kinds: ['spec'],
		find: /\b[\w.-]+\.(?:ts|vue)\b/g,
		why: "a code file's name: which file does it is how-its-built.md's",
	},
	sfx: {
		kinds: ['spec'],
		find: /--sfx-(?!line-width\b|line-gap\b|ring-alpha\b|\*)[\w-]+/g,
		why: "an --sfx- part the app doesn't read: the root theme's (root-theme/) or the fixed CSS's",
	},
}

// How many of each are on a page today. Above fails; below fails until the number here is
// lowered, so a fall can't be taken back. Step 3 of docs/plans/theme-system-docs.md brings each
// to 0.
export const COUNTS = {
	'docs/editor.md': { dates: 9, owner: 9 },
	'docs/theme-system/classes.md': { sfx: 1 },
	'docs/theme-system/collapse.md': { dates: 2, owner: 2, files: 1 },
	'docs/theme-system/component-blocks.md': { dates: 2, files: 3 },
	'docs/theme-system/context-and-states.md': { dates: 1, owner: 1 },
	'docs/theme-system/custom-properties.md': { files: 1, sfx: 11 },
	'docs/theme-system/element-markers.md': { dates: 1, owner: 1 },
	'docs/theme-system/high-contrast.md': { files: 1 },
	'docs/theme-system/layout.md': { dates: 2, owner: 2, files: 5 },
	'docs/theme-system/page-format.md': { dates: 8, owner: 7, files: 7 },
	'docs/theme-system/placing-over.md': { dates: 3, owner: 3 },
	'docs/theme-system/root-theme/README.md': { dates: 9, owner: 9 },
	'docs/theme-system/root-theme/parts.md': { dates: 16, owner: 14 },
	'docs/theme-system/scroll-areas.md': { dates: 1, owner: 1 },
	'docs/theme-system/todo.md': { dates: 52, owner: 34 },
	'docs/theme-system/tokens.md': { dates: 3, owner: 3 },
}

export function count(text, kind) {
	const counts = {}
	for (const [name, { kinds, find }] of Object.entries(PATTERNS))
		if (kinds.includes(kind)) counts[name] = text.match(find)?.length ?? 0
	return counts
}

// The spec's data from the checkout a page is in, so a page in a worktree is checked against its
// own: the classes and their meanings (shared/vocabulary.ts), the tokens (shared/tokens.ts), and
// the validator's rules, each file's one rule. The rules need the checkout's packages.
export async function loadSpec(root) {
	const load = (file) => import(pathToFileURL(join(root, file)).href)
	const ruleFiles = readdirSync(join(root, RULES)).filter((file) => file.endsWith('.ts'))
	const [{ VOCABULARY }, { TOKEN_LIST }, rules] = await Promise.all([
		load('shared/vocabulary.ts'),
		load('shared/tokens.ts'),
		Promise.all(
			ruleFiles.map(async (file) =>
				Object.values(await load(RULES + file)).find(
					(value) => typeof value?.check === 'function',
				),
			),
		).catch((cause) => {
			throw new Error(`${RULES} can't load: run pnpm install in this checkout`, { cause })
		}),
	])
	return { classes: VOCABULARY, tokens: TOKEN_LIST, rules }
}

// A page's lists are made from the data by `pnpm docs:lists`. A list sits between
// `<!-- begin class list: <names> -->` and `<!-- end class list -->`, or the same for a token or
// rule list; the names say which and in what order. A range is named as `--sf-text-*`.
const RULES = 'validator/rules/'
const LISTS = {
	class: { of: (spec) => spec.classes, file: 'shared/vocabulary.ts', make: list },
	token: { of: (spec) => spec.tokens, file: 'shared/tokens.ts', make: list },
	rule: { of: (spec) => spec.rules, file: RULES, make: bullets },
}
const LIST = /<!-- begin (class|token|rule) list: ([^>]*?) -->\n([\s\S]*?)<!-- end \1 list -->/g
const WIDTH = 100

// Words filling lines of at most WIDTH characters, each starting with `lead` (the first with
// `first`, the same length).
function wrap(words, first, lead) {
	const lines = []
	let line = first
	for (const word of words.split(' ')) {
		if (line.length > lead.length && line.length + 1 + word.length > WIDTH) {
			lines.push(line)
			line = lead
		}
		line += (line.length > lead.length ? ' ' : '') + word
	}
	return [...lines, line]
}

// One entry a line or more: its name, then its meaning in a column, wrapped, and below it its
// examples, a range's steps and the classes a token makes.
function list(names, entries) {
	const column = Math.max(...names.map((name) => name.length)) + 3
	const lead = ' '.repeat(column)
	const lines = names.flatMap((name) => {
		const { description, examples, steps, classes } = entries.find(
			(entry) => entry.name === name,
		)
		const more = (label, items) =>
			items?.length ? wrap(items.join(', '), lead + label, lead) : []
		return [
			...wrap(description, name.padEnd(column), lead),
			...more('e.g.', examples),
			...more('steps:', steps),
			...more('classes:', classes),
		]
	})
	return ['```text', ...lines, '```'].join('\n')
}

// A rule a bullet: its name as a bold lead, "(a suggestion)" for a suggestion, then its
// description, as eslint-doc-generator lists rules; a bold lead, so a citation can name the rule.
// One line, never wrapped: a wrapped line starting `+ ` or `- ` is a new list to prettier.
function bullets(names, entries) {
	return names
		.map((name) => {
			const { type, description } = entries.find((entry) => entry.name === name)
			const suggestion = type === 'suggestion' ? ' (a suggestion)' : ''
			return `- **\`${name}\`**${suggestion}: ${description}`
		})
		.join('\n')
}

// The page with each of its lists made again from the data, or the names that aren't in it, each
// with its list's kind.
export function makeLists(text, spec) {
	const unknown = []
	const made = text.replace(LIST, (whole, kind, names) => {
		const entries = LISTS[kind].of(spec)
		const missing = names
			.split(' ')
			.filter((name) => !entries.some((entry) => entry.name === name))
		unknown.push(...missing.map((name) => ({ kind, name })))
		if (missing.length) return whole
		return `<!-- begin ${kind} list: ${names} -->\n\n${LISTS[kind].make(names.split(' '), entries)}\n\n<!-- end ${kind} list -->`
	})
	return { made, unknown }
}

// The names in each of a page's lists of a kind (`class`, `token`, `rule`).
export const listed = (text, kind) =>
	[...text.matchAll(LIST)]
		.filter((found) => found[1] === kind)
		.map((found) => found[2].split(' '))

// What doesn't belong in a list: a name that isn't in the data.
export const notInData = ({ kind, name }) =>
	`a ${kind} list names ${name}, which ${LISTS[kind].file} hasn't`

// What's wrong with one page, from the repo's root, against the spec's data.
export function checkPage(path, text, spec) {
	const { kind, problems } = frontMatter(text)
	if (problems.length) return problems.map((problem) => `${path}: ${problem}`)
	const kept = COUNTS[path] ?? {}
	const out = []
	const { made, unknown } = makeLists(text, spec)
	for (const entry of unknown) out.push(`${path}: ${notInData(entry)}`)
	if (!unknown.length && made !== text)
		out.push(`${path}: a list isn't as the data makes it: run pnpm docs:lists`)
	for (const [name, found] of Object.entries(count(text, kind))) {
		const allowed = kept[name] ?? 0
		if (found > allowed)
			out.push(`${path}: ${found} of ${PATTERNS[name].why}, more than the ${allowed} kept`)
		if (found < allowed)
			out.push(`${path}: ${name} fell to ${found}: lower its count in test/themeDocs.mjs`)
	}
	return out
}
