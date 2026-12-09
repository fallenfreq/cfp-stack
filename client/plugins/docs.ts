import { docReaders, isPublicDoc, isSiteDoc } from '@somefreq-app/shared/docs'
import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

// The public docs of the site's /docs, built in as `virtual:public-docs`: each doc's path in docs/,
// its readers and its source. The maintainers' docs never enter the client's build, whose files
// anyone can fetch; the API keeps them (api/scripts/maintainerDocs.ts).

const VIRTUAL = 'virtual:public-docs'

export default function docs(docsFolder: string): Plugin {
	const root = path.resolve(docsFolder)
	return {
		name: 'docs',
		resolveId: (id) => (id === VIRTUAL ? '\0' + VIRTUAL : undefined),
		load(id) {
			if (id !== '\0' + VIRTUAL) return undefined
			// Watching the folder too picks up a doc added while the build watches.
			this.addWatchFile(root)
			const files = fs
				.readdirSync(root, { recursive: true, encoding: 'utf8' })
				.map((file) => file.split(path.sep).join('/'))
				.filter(isSiteDoc)
				.sort()
			const docs = files.flatMap((file) => {
				const source = fs.readFileSync(path.join(root, file), 'utf8')
				this.addWatchFile(path.join(root, file))
				return isPublicDoc(source) ? [{ file, readers: docReaders(source), source }] : []
			})
			return `export const publicDocs = ${JSON.stringify(docs)}`
		},
	}
}
