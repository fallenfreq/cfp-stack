<template>
	<SfPageShell :title="doc?.title ?? 'Docs'">
		<!-- The docs are the repo's own files, so their HTML is trusted. -->
		<div v-if="ready" class="sl-stack sf-gap-lg">
			<!-- eslint-disable-next-line vue/no-v-html -- the repo's own docs, not anyone's input -->
			<div v-if="doc" class="sl-stack sf-gap-md" @click="follow" v-html="doc.html" />
			<p v-else-if="failed">
				This doc couldn't be loaded just now. Try again later.
				<RouterLink to="/docs">All docs</RouterLink>
			</p>
			<p v-else>
				There's no doc at this address. <RouterLink to="/docs">All docs</RouterLink>
			</p>
			<nav v-if="!path" aria-label="The docs" class="sl-stack sf-gap-md">
				<h2 class="sf-heading-2">The pages</h2>
				<p>
					The words they use are in the <RouterLink to="/glossary">glossary</RouterLink>.
				</p>
				<section v-for="list in lists" :key="list.heading" class="sl-stack sf-gap-2xs">
					<h3 class="sf-heading-3">{{ list.heading }}</h3>
					<ul class="sl-stack sf-gap-2xs">
						<li v-for="entry in list.docs" :key="entry.file">
							<RouterLink :to="routeOf(entry.file)">{{ entry.title }}</RouterLink>
						</li>
					</ul>
				</section>
			</nav>
		</div>
	</SfPageShell>
</template>

<script setup lang="ts">
// The docs at /docs: the entry page (what the system is, then its pages by who they're for),
// and each doc at its path in docs/ without .md (a folder's README at the folder's path).
// Public docs are built into the site; an admin also gets the maintainers' docs from the server
// (api/scripts/maintainerDocs.ts). A link goes only where its reader can follow; otherwise it's plain text.
import { hasRole, whenSignInKnown } from '@/services/session'
import { docTitle } from '@somefreq-app/shared/docs'
import { Marked } from 'marked'
import { publicDocs } from 'virtual:public-docs'
import { computed, nextTick, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface Doc {
	title: string
	body: string
}

// The entry page shows the overview up to its own list of pages, and lists the pages in that
// list's order (docs/theme-system/README.md, "The pages"). Paths here are inside docs/.
const OVERVIEW = 'docs/theme-system/README.md'.replace(/^docs\//, '')
const ROLES = [
	{ reader: 'theme', heading: 'For theme authors' },
	{ reader: 'component', heading: 'For component authors' },
	{ reader: 'content', heading: 'For content authors' },
]

// A doc's title and body, its front matter and title line taken off.
function parse(source: string, file: string): Doc {
	const body = source.replace(/^---\n[\s\S]*?\n---\n/, '')
	return { title: docTitle(body, file), body: body.replace(/^# .+\n/m, '') }
}

const route = useRoute()
const router = useRouter()

const PUBLIC = new Map(publicDocs.map(({ file, source }) => [file, parse(source, file)]))

// A folder's README is at the folder's path; the docs' own README, whose folder is the entry
// page's, at /docs/README.
const routeOf = (file: string) => '/docs/' + file.replace(/\/README\.md$/, '').replace(/\.md$/, '')

// The maintainers' docs, for an admin: their index, and each one once opened. null: it couldn't
// be had just now, so it's asked for again at the next address.
const signInKnown = ref(false)
void whenSignInKnown().then(() => (signInKnown.value = true))
const isAdmin = computed(() => hasRole('admin'))
const hidden = shallowRef<Map<string, string> | null | undefined>()
const opened = shallowRef(new Map<string, Doc | null>())

watch(
	() => [isAdmin.value, route.path] as const,
	async ([admin], _, onCleanup) => {
		let current = true
		onCleanup(() => (current = false))
		if (!admin) return void (hidden.value = undefined)
		if (hidden.value) return
		hidden.value = undefined
		const index = await fetch('/maintainer-docs/index.json')
			.then(
				(answer): Promise<unknown> =>
					answer.ok ? answer.json() : Promise.reject(answer.status),
			)
			.catch((error: unknown) => {
				console.warn("Couldn't list the maintainers' docs:", error)
				return null
			})
		if (current)
			hidden.value =
				index === null
					? null
					: new Map(
							(Array.isArray(index) ? index : []).flatMap((entry: unknown) =>
								isIndexEntry(entry) ? [[entry.file, entry.title]] : [],
							),
						)
	},
	{ immediate: true },
)

const isIndexEntry = (entry: unknown): entry is { file: string; title: string } =>
	typeof entry === 'object'
	&& entry !== null
	&& 'file' in entry
	&& typeof entry.file === 'string'
	&& 'title' in entry
	&& typeof entry.title === 'string'

// Whether this reader can open a doc: a public one, or a maintainers' one for an admin.
const canOpen = (file: string) => PUBLIC.has(file) || (hidden.value?.has(file) ?? false)

// A heading's id as GitHub makes one, so links to a section work as they do on GitHub.
const anchor = (text: string) =>
	text
		.toLowerCase()
		.replace(/<[^>]+>/g, '')
		.replace(/[^\w\s-]/g, '')
		.replace(/\s/g, '-')

// Where a link in `file` goes: a doc this reader can open, or the glossary, stays on the site;
// anything else isn't linked.
function hrefOf(target: string, file: string): string | undefined {
	if (/^[a-z]+:|^#/.test(target)) return target
	const url = new URL(target, `https://repo/docs/${file}`)
	if (!url.pathname.startsWith('/docs/')) return undefined
	const inDocs = url.pathname.replace(/^\/docs\//, '')
	if (inDocs === 'glossary.md') return '/glossary' + url.hash
	const found = [inDocs, `${inDocs.replace(/\/$/, '')}/README.md`].find(canOpen)
	return found && routeOf(found) + url.hash
}

function render(file: string, body: string) {
	const marked = new Marked({
		renderer: {
			heading({ tokens, depth, text }) {
				const level = Math.min(depth, 3)
				return `<h${depth} id="${anchor(text)}" class="sf-heading-${level}">${this.parser.parseInline(tokens)}</h${depth}>\n`
			},
			link({ href, tokens }) {
				const text = this.parser.parseInline(tokens)
				const to = hrefOf(href, file)
				return to === undefined ? text : `<a href="${to}">${text}</a>`
			},
		},
	})
	const html = marked.parse(body, { async: false })
	// A doc named in code (`docs/auth.md`, `tokens.md`) links to it, from the repo's root or the
	// doc's own folder, if this reader can open it.
	const folder = file.includes('/') ? file.replace(/[^/]+$/, '') : ''
	return html
		.replace(/<code>([\w./-]+\.md)<\/code>/g, (_, name: string) => {
			const inDocs = name.replace(/^docs\//, '')
			if (inDocs === 'glossary.md')
				return `<a href="/glossary"><code class="sf">${name}</code></a>`
			const found = [name.startsWith('docs/') ? inDocs : folder + name, inDocs].find(canOpen)
			const code = `<code class="sf">${name}</code>`
			return found ? `<a href="${routeOf(found)}">${code}</a>` : code
		})
		.replace(/<code>/g, '<code class="sf">')
}

const path = computed(() => {
	const param = route.params['path']
	return (Array.isArray(param) ? param.join('/') : (param ?? '')).replace(/\/$/, '')
})

// The doc at this address: the overview, up to its own list of pages, on the entry page.
const file = computed(() => {
	if (!path.value) return OVERVIEW
	return [`${path.value}.md`, `${path.value}/README.md`].find(canOpen)
})

watch(
	file,
	async (wanted) => {
		if (!wanted || PUBLIC.has(wanted) || opened.value.get(wanted)) return
		// A doc that failed before is asked for again, and not shown as failed meanwhile.
		if (opened.value.has(wanted)) {
			const others = new Map(opened.value)
			others.delete(wanted)
			opened.value = others
		}
		const found = await fetch(`/maintainer-docs/${wanted}`)
			.then(async (answer) => (answer.ok ? parse(await answer.text(), wanted) : null))
			.catch((error: unknown) => {
				console.warn(`Couldn't load ${wanted}:`, error)
				return null
			})
		opened.value = new Map(opened.value).set(wanted, found)
	},
	{ immediate: true },
)

// Ready once it's known whether this reader is an admin, an admin's index is in, and a
// maintainers' doc they opened has come.
const ready = computed(() => {
	if (!signInKnown.value || (isAdmin.value && hidden.value === undefined)) return false
	const wanted = file.value
	return !wanted || PUBLIC.has(wanted) || opened.value.has(wanted)
})

// A doc that couldn't be had, or, for an admin, the maintainers' index (any address but the
// entry page's that isn't a public doc might be one of theirs).
const failed = computed(() =>
	file.value
		? opened.value.get(file.value) === null
		: isAdmin.value && hidden.value === null && !!path.value,
)

const doc = computed(() => {
	const wanted = file.value
	const found = wanted && (PUBLIC.get(wanted) ?? opened.value.get(wanted))
	if (!wanted || !found) return undefined
	const body = path.value ? found.body : found.body.replace(/^## The pages\n[\s\S]*/m, '')
	return { title: path.value ? found.title : 'Docs', html: render(wanted, body) }
})

// The overview's own order of its pages ("The pages"), each named in code.
const overviewOrder = (() => {
	const overview = PUBLIC.get(OVERVIEW)?.body ?? ''
	const section = overview.match(/^## The pages\n([\s\S]*)/m)?.[1] ?? ''
	return [...section.matchAll(/`([\w./-]+\.md)`/g)].map(([, name = '']) =>
		name.startsWith('docs/') ? name.replace(/^docs\//, '') : `theme-system/${name}`,
	)
})()
const placeOf = (file: string) => {
	const place = overviewOrder.indexOf(file)
	return place === -1 ? overviewOrder.length : place
}

// The public docs by who they're for, then, for an admin, the maintainers' docs.
const lists = computed(() => {
	const byRole = ROLES.map(({ reader, heading }) => ({
		heading,
		docs: publicDocs
			.filter((entry) => entry.file !== OVERVIEW && entry.readers.includes(reader))
			.map(({ file }) => ({ file, title: PUBLIC.get(file)?.title ?? file }))
			.sort((a, b) => placeOf(a.file) - placeOf(b.file) || a.file.localeCompare(b.file)),
	}))
	const forMaintainers = [...(hidden.value ?? [])].map(([file, title]) => ({ file, title }))
	return forMaintainers.length
		? [...byRole, { heading: 'For maintainers', docs: forMaintainers }]
		: byRole
})

// A link inside a doc goes through the router, so the page doesn't reload.
function follow(event: MouseEvent) {
	const link = event.target instanceof Element ? event.target.closest('a') : null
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
