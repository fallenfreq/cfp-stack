<template>
	<!-- The cursor stays in the editor: the arrow keys move the highlight (current, which Enter
	     picks) and a press on a row doesn't take the focus. -->
	<div class="slash-menu sf-depth-2 sf-size-xs sf-is-overlay">
		<SfMenu v-if="items.length">
			<li v-for="(item, index) in items" :key="item.title">
				<SfMenuItem
					:current="index === selectedIndex"
					@mousedown.prevent
					@click="selectItem(index)"
				>
					{{ item.title }}
				</SfMenuItem>
			</li>
		</SfMenu>
		<div v-else class="slash-empty sf-loudness-1 sf-size-xs">No Commands</div>
	</div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

const props = defineProps<{
	items: { title: string; command: (args: { editor: any; range: any }) => void }[]
	editor: any
	range: any
}>()

const selectedIndex = ref(0)

watch(
	() => props.items,
	() => {
		selectedIndex.value = 0
	},
)

const selectItem = (index: number) => {
	const item = props.items[index]
	if (item) {
		item.command({ editor: props.editor, range: props.range })
	}
}

const onKeyDown = (event: KeyboardEvent) => {
	if (props.items.length === 0) return false

	if (event.key === 'ArrowDown') {
		selectedIndex.value = (selectedIndex.value + 1) % props.items.length
		return true
	} else if (event.key === 'ArrowUp') {
		selectedIndex.value = (selectedIndex.value - 1 + props.items.length) % props.items.length
		return true
	} else if (event.key === 'Enter') {
		selectItem(selectedIndex.value)
		return true
	}
	return false
}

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
