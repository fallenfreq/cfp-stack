<template>
	<SfPageShell :title="doc?.title ?? 'Docs'">
		<!-- The docs are the repo's own files, so their HTML is trusted. -->
		<div class="sl-stack sf-gap-lg">
			<nav v-if="!path" aria-label="All docs" class="sl-stack sf-gap-md">
				<p>
					Every doc in the project, as written in its <code class="sf">docs</code> folder.
					The words they use are in the <RouterLink to="/glossary">glossary</RouterLink>.
				</p>
				<section v-for="group in groups" :key="group.folder" class="sl-stack sf-gap-2xs">
					<h2 class="sf-heading-3">{{ group.folder || 'The project' }}</h2>
					<ul class="sl-stack sf-gap-2xs">
						<li v-for="entry in group.docs" :key="entry.file">
							<RouterLink :to="entry.to">{{ entry.title }}</RouterLink>
						</li>
					</ul>
				</section>
			</nav>
			<!-- eslint-disable-next-line vue/no-v-html -- the repo's own docs, not anyone's input -->
			<div v-if="doc" class="sl-stack sf-gap-md" @click="follow" v-html="doc.html" />
			<p v-else>
				There's no doc at this address. <RouterLink to="/docs">All docs</RouterLink>
			</p>
		</div>
	</SfPageShell>
</template>

<script setup lang="ts">
// The repo's docs/ folder as pages of the site: /docs lists them, /docs/<path> shows one (its
// file's path without .md; a folder's README at the folder's path).
import { Marked } from 'marked'
import { computed, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const SOURCES = import.meta.glob<string>('../../../docs/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true,
})
const REPOSITORY = 'https://github.com/fallenfreq/cfp-stack/blob/main/'

// Each doc by its path inside docs/, its frontmatter and title line taken off.
const FILES = new Map(
	Object.entries(SOURCES).map(([key, source]) => {
		const body = source.replace(/^---\n[\s\S]*?\n---\n/, '')
		const title = body.match(/^# (.+)$/m)?.[1] ?? key
		return [key.replace('../../../docs/', ''), { title, body: body.replace(/^# .+\n/m, '') }]
	}),
)

const routeOf = (file: string) =>
	'/docs/' + file.replace(/(^|\/)README\.md$/, '').replace(/\.md$/, '')

// A heading's id as GitHub makes one, so links to a section work as they do on GitHub.
const anchor = (text: string) =>
	text
		.toLowerCase()
		.replace(/<[^>]+>/g, '')
		.replace(/[^\w\s-]/g, '')
		.replace(/\s/g, '-')

// Where a link or a named file in `file` goes: a doc stays on the site, anything else in the repo
// opens on GitHub.
function hrefOf(target: string, file: string) {
	if (/^[a-z]+:|^#|^\//.test(target)) return target
	const url = new URL(target, `https://repo/docs/${file}`)
	const inDocs = url.pathname.replace(/^\/docs\//, '')
	if (url.pathname.startsWith('/docs/') && FILES.has(inDocs)) return routeOf(inDocs) + url.hash
	return REPOSITORY + url.pathname.slice(1) + url.hash
}

function render(file: string, body: string) {
	const marked = new Marked({
		renderer: {
			heading({ tokens, depth, text }) {
				const level = Math.min(depth, 3)
				return `<h${depth} id="${anchor(text)}" class="sf-heading-${level}">${this.parser.parseInline(tokens)}</h${depth}>\n`
			},
			link({ href, tokens }) {
				return `<a href="${hrefOf(href, file)}">${this.parser.parseInline(tokens)}</a>`
			},
		},
	})
	const html = marked.parse(body, { async: false })
	// A doc named in code (`docs/auth.md`, `tokens.md`) links to it, from the repo's root or the
	// doc's own folder.
	const folder = file.includes('/') ? file.replace(/[^/]+$/, '') : ''
	return html
		.replace(/<code>([\w./-]+\.md)<\/code>/g, (_, name: string) => {
			const inDocs = name.replace(/^docs\//, '')
			const found = [name.startsWith('docs/') ? inDocs : folder + name, inDocs].find((f) =>
				FILES.has(f),
			)
			const code = `<code class="sf">${name}</code>`
			return found ? `<a href="${routeOf(found)}">${code}</a>` : code
		})
		.replace(/<code>/g, '<code class="sf">')
}

const route = useRoute()
const router = useRouter()
const path = computed(() => {
	const param = route.params['path']
	return (Array.isArray(param) ? param.join('/') : (param ?? '')).replace(/\/$/, '')
})
const doc = computed(() => {
	const file = path.value
		? [`${path.value}.md`, `${path.value}/README.md`].find((f) => FILES.has(f))
		: 'README.md'
	const found = file && FILES.get(file)
	return found ? { title: found.title, html: render(file, found.body) } : undefined
})

const groups = computed(() => {
	const byFolder = new Map<string, { file: string; title: string; to: string }[]>()
	for (const [file, { title }] of FILES) {
		const folder = file.includes('/') ? file.replace(/\/[^/]+$/, '') : ''
		byFolder.set(folder, [...(byFolder.get(folder) ?? []), { file, title, to: routeOf(file) }])
	}
	return [...byFolder]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([folder, docs]) => ({
			folder,
			docs: docs.sort((a, b) => a.file.localeCompare(b.file)),
		}))
})

// A link inside a doc goes through the router, so the page doesn't reload.
function follow(event: MouseEvent) {
	const link = (event.target as Element).closest('a')
	const href = link?.getAttribute('href')
	if (!href?.startsWith('/') || event.metaKey || event.ctrlKey) return
	event.preventDefault()
	void router.push(href)
}

// Scroll to the section a link names once the doc is on the page.
watch(
	() => [doc.value, route.hash],
	async () => {
		await nextTick()
		if (route.hash)
			document.getElementById(decodeURIComponent(route.hash.slice(1)))?.scrollIntoView()
		else window.scrollTo(0, 0)
	},
	{ immediate: true },
)
</script>
