<template>
	<!-- A list of options for what's typed after the slash: the cursor stays in the editor, the
	     arrow keys and the pointer move the highlight, Enter or a press picks. -->
	<div class="slash-menu sf-depth-2 sf-size-xs sf-is-overlay">
		<SfOptionList
			v-if="items.length"
			:id="listId"
			v-model:highlighted="highlighted"
			label="Commands"
			:options="items"
			:option-key="(item) => item.title"
			@pick="pick"
		>
			<template #default="{ option }">{{ option.title }}</template>
		</SfOptionList>
		<div v-else class="slash-empty sf-loudness-1 sf-size-xs">No Commands</div>
	</div>
</template>

<script lang="ts" setup>
import { useHighlightedOption } from '@/composables/useHighlightedOption'
import type { SlashItem } from '@/editor/extensions/commands/suggestion'
import type { SuggestionProps } from '@tiptap/suggestion'
import { watchPostEffect } from 'vue'

const props = defineProps<
	Pick<SuggestionProps<SlashItem>, 'items' | 'editor' | 'range'> & {
		// Set once, when the menu opens (suggestion.ts).
		listId: string
	}
>()

const { highlighted, highlightedId, pick, onKeyDown } = useHighlightedOption(
	props.listId,
	() => props.items,
	(item) => item.command({ editor: props.editor, range: props.range }),
)

// The editor keeps the focus, so while a row is highlighted it names the row and the list, and a
// screen reader reads the row the arrows reach. Taken off before each change and when the menu
// closes; after the update, so the row it names is in the page.
watchPostEffect((onCleanup) => {
	const id = highlightedId.value
	if (!id) return
	const field = props.editor.view.dom
	field.setAttribute('aria-controls', props.listId)
	field.setAttribute('aria-activedescendant', id)
	field.setAttribute('aria-autocomplete', 'list')
	onCleanup(() => {
		field.removeAttribute('aria-controls')
		field.removeAttribute('aria-activedescendant')
		field.removeAttribute('aria-autocomplete')
	})
})

// TipTap passes the editor's keys in through here (suggestion.ts).
defineExpose({ onKeyDown })
</script>

<style scoped>
@layer ui {
	/* A minimum width, so it doesn't narrow and widen as typing filters it. */
	.slash-menu {
		overflow-y: auto;
		min-width: 200px;
		scrollbar-width: none;
	}
	.slash-menu::-webkit-scrollbar {
		display: none;
	}

	.slash-empty {
		padding: var(--sf-padding);
		text-align: center;
	}
}
</style>
