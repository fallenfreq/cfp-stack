import { nextTick, onUnmounted, ref, watch, type Ref } from 'vue'

export function useScrollOverflow(elRef: Ref<HTMLElement | null>, refreshKey?: Ref<unknown>) {
	const top = ref(false)
	const right = ref(false)
	const bottom = ref(false)
	const left = ref(false)
	let ro: ResizeObserver | null = null
	let mo: MutationObserver | null = null
	let watched: HTMLElement | null = null

	const sync = () => {
		const el = elRef.value
		if (!el) return
		// Read computed padding so the threshold is "content beyond the padding
		// edge is hidden" — theme-independent and handles momentum-scroll
		// imprecision (the element can't scroll into its own end padding).
		// Math.max(..., 2) keeps a minimum sub-pixel buffer when padding is 0.
		const style = getComputedStyle(el)
		const leftEpsilon = Math.max(parseFloat(style.paddingLeft) || 0, 2)
		const rightEpsilon = Math.max(parseFloat(style.paddingRight) || 0, 2)
		const topEpsilon = Math.max(parseFloat(style.paddingTop) || 0, 2)
		const bottomEpsilon = Math.max(parseFloat(style.paddingBottom) || 0, 2)
		const maxScrollLeft = el.scrollWidth - el.clientWidth
		const maxScrollTop = el.scrollHeight - el.clientHeight
		left.value = el.scrollLeft > leftEpsilon
		right.value = maxScrollLeft - el.scrollLeft > rightEpsilon
		top.value = el.scrollTop > topEpsilon
		bottom.value = maxScrollTop - el.scrollTop > bottomEpsilon
	}

	const refresh = async () => {
		await nextTick()
		sync()
	}

	const unwatch = () => {
		watched?.removeEventListener('scroll', sync)
		ro?.disconnect()
		mo?.disconnect()
		ro = null
		mo = null
		watched = null
	}

	// Follows the scroll area, not the component: one that appears later (after a list loads,
	// or behind a condition) is watched from when it appears, and let go when it goes.
	watch(
		elRef,
		(el) => {
			if (el === watched) return
			unwatch()
			if (!el) {
				top.value = right.value = bottom.value = left.value = false
				return
			}
			watched = el
			refresh()
			el.addEventListener('scroll', sync, { passive: true })
			// Re-sync when the area changes size (e.g. FloatingToolbar updating maxWidth on every
			// transaction) or what's in it does: at its limit the area keeps its size while rows
			// are added or change. ResizeObserver fires after layout, so the sizes are up to date.
			const sized = new ResizeObserver(sync)
			const observeAll = () => {
				sized.disconnect()
				sized.observe(el)
				for (const child of el.children) sized.observe(child)
			}
			observeAll()
			ro = sized
			// A child put in or taken out is watched from then on.
			mo = new MutationObserver(() => {
				observeAll()
				sync()
			})
			mo.observe(el, { childList: true })
		},
		{ immediate: true, flush: 'post' },
	)

	onUnmounted(unwatch)

	if (refreshKey) watch(refreshKey, refresh)

	return { top, right, bottom, left, sync }
}
