<template>
	<SfPageShell title="Glossary">
		<div class="sl-stack sf-gap-lg">
			<p>
				The words the docs use that a reader might not know, each defined once. The docs'
				own copy is docs/glossary.md, made from the same data.
			</p>
			<section v-for="group in groups" :key="group.kind" class="sl-stack sf-gap-md">
				<h2 class="sf-heading-2">{{ group.heading }}</h2>
				<dl class="sl-stack sf-gap-md">
					<div v-for="term in group.terms" :id="anchor(term.name)" :key="term.name">
						<dt class="sf-heading-3">{{ term.name }}</dt>
						<dd class="sl-stack sf-gap-2xs">
							<p>
								<template v-for="(part, index) in parts(term)" :key="index">
									<code v-if="index % 2" class="sf">{{ part }}</code>
									<template v-else>{{ part }}</template>
								</template>
							</p>
							<p v-if="term.more?.length || term.see?.length">
								<template v-if="term.more?.length">
									More:
									<template v-for="(item, index) in term.more" :key="index"
										><a :href="hrefOf(item)">{{ labelOf(item) }}</a
										>{{ index < term.more.length - 1 ? '; ' : '. ' }}</template
									>
								</template>
								<template v-if="term.see?.length">
									See also:
									<template v-for="(name, index) in term.see" :key="name"
										><a :href="`#${anchor(name)}`">{{ name }}</a
										>{{ index < term.see.length - 1 ? ', ' : '.' }}</template
									>
								</template>
							</p>
						</dd>
					</div>
				</dl>
			</section>
		</div>
	</SfPageShell>
</template>

<script setup lang="ts">
// The docs' glossary as a page of the site, from the same data as docs/glossary.md
// (docs/README.md, "The glossary").
import {
	definitionOf,
	GLOSSARY,
	TERM_KINDS,
	type More,
	type Term,
	type TermKind,
} from '@somefreq-app/shared/glossary'

const HEADINGS: Record<TermKind, string> = {
	spec: "The system's words",
	css: "CSS's words",
	'root-theme': "The root theme's words",
	editor: "The editor's words",
}
const REPOSITORY = 'https://github.com/fallenfreq/cfp-stack/blob/main/'

const groups = TERM_KINDS.map((kind) => ({
	kind,
	heading: HEADINGS[kind],
	terms: GLOSSARY.filter((term) => term.kind === kind).sort((a, b) =>
		a.name.localeCompare(b.name),
	),
})).filter((group) => group.terms.length)

// A heading's id as GitHub makes one, so "See also" works the same here as on docs/glossary.md.
const anchor = (name: string) =>
	name
		.toLowerCase()
		.replace(/[^\w\s-]/g, '')
		.replace(/\s/g, '-')

// The definition split at its backticks: odd parts are code.
const parts = (term: Term) => (definitionOf(term) ?? '').split('`')

const hrefOf = (item: More) => ('doc' in item ? REPOSITORY + item.doc : item.url)
const labelOf = (item: More) => ('doc' in item ? `${item.doc}, "${item.section}"` : item.title)
</script>
