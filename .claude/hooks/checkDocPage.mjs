// After Claude edits a file: if it's a design system page, its checks run now, while writing, not
// at the end (docs/README.md, "Decisions"). Claude Code gives the edit as JSON on stdin; exit 2
// hands the message on stderr back to Claude.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { checkPage, isPage, loadSpec } from '../../test/themeDocs.mjs'

// The checkout the file is in, found from the file, so an edit in a worktree is checked too.
function checkoutOf(file) {
	for (let folder = dirname(file); folder !== dirname(folder); folder = dirname(folder))
		if (existsSync(join(folder, '.git'))) return folder
}

const input = JSON.parse(readFileSync(0, 'utf8'))
const filePath = input.tool_input?.file_path
const root = filePath && checkoutOf(filePath)
const path = root && relative(root, filePath)
if (path && isPage(path)) {
	// A hook that throws is silent, so a spec that can't load (a worktree with no packages yet) is
	// a problem it reports.
	const problems = await loadSpec(root).then(
		(spec) => checkPage(path, readFileSync(filePath, 'utf8'), spec),
		(error) => [error.message],
	)
	if (problems.length) {
		process.stderr.write(
			`${problems.join('\n')}\nWrite each kind in its home (docs/README.md, "The design system's docs").\n`,
		)
		process.exit(2)
	}
}
