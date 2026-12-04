// `pnpm docs:lists`: makes each class list on the theme system's pages again from the class data
// (shared/vocabulary.ts), which test/themeDocs.mjs says how.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { classLists, loadClasses, pages } from '../test/themeDocs.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const classes = await loadClasses(ROOT)
let failed = false
for (const page of pages(ROOT)) {
	const text = readFileSync(ROOT + page, 'utf8')
	const { made, unknown } = classLists(text, classes)
	if (unknown.length) {
		console.error(`${page}: no class ${unknown.join(', ')} in shared/vocabulary.ts`)
		failed = true
	} else if (made !== text) {
		writeFileSync(ROOT + page, made)
		console.log(`${page}: written`)
	}
}
if (failed) process.exit(1)
