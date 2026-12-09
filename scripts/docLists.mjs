// `pnpm docs:lists`: makes each class, token, rule and name list on the design system's pages, and
// the glossary's entries, again from their data (shared/vocabulary.ts, shared/tokens.ts,
// validator/rules/, shared/layouts.ts, shared/glossary.ts), which test/themeDocs.mjs and
// test/glossary.mjs say how.
import { readFileSync, writeFileSync } from 'node:fs'
import { GLOSSARY_PAGE, glossaryProblems, loadGlossary, makeGlossary } from '../test/glossary.mjs'
import { loadSpec, makeLists, notInData, pages } from '../test/themeDocs.mjs'

const ROOT = new URL('../', import.meta.url).pathname
const spec = await loadSpec(ROOT)
let failed = false
const write = (page, text, made) => {
	if (made === text) return
	writeFileSync(ROOT + page, made)
	console.log(`${page}: written`)
}
for (const page of pages(ROOT)) {
	const text = readFileSync(ROOT + page, 'utf8')
	const { made, unknown } = makeLists(text, spec)
	if (unknown.length) {
		for (const entry of unknown) console.error(`${page}: ${notInData(entry)}`)
		failed = true
	} else write(page, text, made)
}
const glossary = await loadGlossary(ROOT)
const problems = glossaryProblems(glossary)
if (problems.length) {
	for (const problem of problems) console.error(`shared/glossary.ts: ${problem}`)
	failed = true
} else {
	const text = readFileSync(ROOT + GLOSSARY_PAGE, 'utf8')
	write(GLOSSARY_PAGE, text, makeGlossary(text, glossary))
}
if (failed) process.exit(1)
