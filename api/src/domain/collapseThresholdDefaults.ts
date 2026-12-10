// The breakpoints' widths a site starts with: the seed writes them, and `pnpm docs:lists` shows
// them on docs/design-system/essentials/responsive.md. No imports, so the docs' tools load this
// file as it is.
export const COLLAPSE_THRESHOLDS = [
	{ name: 'xs', value: '380px' },
	{ name: 'sm', value: '640px' },
	{ name: 'md', value: '768px' },
] as const
