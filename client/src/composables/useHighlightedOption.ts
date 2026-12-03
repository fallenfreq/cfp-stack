import { computed, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'

// A row's id in a list of options (SfOptionList): the list's id and the row's place.
export const optionId = (listId: string, index: number) => `${listId}-option-${index}`

// Which option of a list is highlighted while the focus stays in a field (the editor, a search
// box): the arrows move it, Enter picks it. The list's id comes from the caller, as useId counts
// per render root and TipTap renders its menus as roots of their own.
export function useHighlightedOption<T>(
	listId: string,
	options: MaybeRefOrGetter<readonly T[]>,
	onPick: (option: T) => void,
) {
	const highlighted = ref(0)

	// A new list (a new array) highlights its first option again; one changed in place keeps the
	// index, which may be past its end.
	watch(
		() => toValue(options),
		() => {
			highlighted.value = 0
		},
	)

	const highlightedId = computed(() =>
		toValue(options).length ? optionId(listId, highlighted.value) : undefined,
	)

	const pick = (index: number) => {
		const option = toValue(options)[index]
		if (option !== undefined) onPick(option)
	}

	// True when the key was used, so whoever passed it on goes no further with it.
	const onKeyDown = (event: KeyboardEvent): boolean => {
		const count = toValue(options).length
		if (!count) return false
		if (event.key === 'ArrowDown') highlighted.value = (highlighted.value + 1) % count
		else if (event.key === 'ArrowUp')
			highlighted.value = (highlighted.value - 1 + count) % count
		else if (event.key === 'Enter') pick(highlighted.value)
		else return false
		return true
	}

	return { highlighted, highlightedId, pick, onKeyDown }
}
