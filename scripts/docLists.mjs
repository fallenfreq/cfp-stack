// `pnpm docs:lists`: makes each class, token and rule list on the theme system's pages again from
// the spec's data (shared/vocabulary.ts, shared/tokens.ts, validator/rules/), which
// test/themeDocs.mjs says how.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { loadSpec, makeLists, notInData, pages } from '../test/themeDocs.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const spec = await loadSpec(ROOT)
let failed = false
for (const page of pages(ROOT)) {
	const text = readFileSync(ROOT + page, 'utf8')
	const { made, unknown } = makeLists(text, spec)
	if (unknown.length) {
		for (const entry of unknown) console.error(`${page}: ${notInData(entry)}`)
		failed = true
	} else if (made !== text) {
		writeFileSync(ROOT + page, made)
		console.log(`${page}: written`)
	}
}
if (failed) process.exit(1)
