// Which docs the site shows to everyone, and which only to admins: a doc is public when its front
// matter names an author group among its readers (`for:` theme, component or content;
// docs/README.md, "The design system's docs"). The rest are the maintainers'. One rule for the
// client's build, which carries the public ones, and the API's, which keeps the others.

const AUTHORS = ['theme', 'component', 'content']

/** The readers a doc's front matter names (`for: [theme, maintainers]`); none if it has no list. */
export function docReaders(source: string): string[] {
	const frontMatter = source.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ''
	return (frontMatter.match(/^for:\s*\[(.*)\]$/m)?.[1] ?? '')
		.split(',')
		.map((reader) => reader.trim())
		.filter(Boolean)
}

/** Whether everyone may read a doc: one of its readers is an author group. */
export const isPublicDoc = (source: string) =>
	docReaders(source).some((reader) => AUTHORS.includes(reader))

/** A doc's title, as plain text (its code marks dropped); `file` if it has none. */
export const docTitle = (source: string, file: string) =>
	(source.match(/^# (.+)$/m)?.[1] ?? file).replaceAll('`', '')

/** Whether a file in docs/ is a doc of /docs: any Markdown file but the glossary, which the site
 * has at /glossary. `file` is its path inside docs/. */
export const isSiteDoc = (file: string) => file.endsWith('.md') && file !== 'glossary.md'
