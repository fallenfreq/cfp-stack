// The SF system's tokens: the settings a theme gives values to, each with its kind, its meaning
// and the classes it makes, whichever root theme is underneath. The seed's values are typed by
// them, the generator makes their classes from them, and the theme system's pages make their token
// lists from them (`pnpm docs:lists`).

// What a value is, so a tool knows how to edit it.
export const TOKEN_KINDS = ['color-triplet', 'length', 'number', 'text', 'shadow-shape'] as const
export type TokenKind = (typeof TOKEN_KINDS)[number]

// The classes a setting makes, each family a closed set of names, each named by what it does: its
// prefix followed by the setting's name without `--sf-` (`name`), or by its step in its range
// (`step`).
export const CLASS_FAMILIES = {
	property: { classes: { sets: 'sf-' }, from: 'name' },
	// The layouts' room channels.
	room: { classes: { gap: 'sf-gap-', padding: 'sf-padding-' }, from: 'step' },
	// The shape, drawn in the shadow colour.
	shadow: { classes: { shadow: 'sf-' }, from: 'name' },
	colour: {
		classes: {
			background: 'sf-bg-',
			words: 'sf-color-',
			border: 'sf-border-',
			shadow: 'sf-shadow-color-',
		},
		from: 'name',
	},
	// How strongly each colour class above shows.
	seeThrough: {
		classes: {
			background: 'sf-bg-alpha-',
			words: 'sf-color-alpha-',
			border: 'sf-border-alpha-',
			shadow: 'sf-shadow-alpha-',
		},
		from: 'step',
	},
	// The colour of the property the setting names.
	themeColour: { classes: { sets: 'sf-' }, from: 'name' },
} as const

// The properties a `property` class can set, and a `themeColour` class.
export type TokenProperty =
	| 'font-family'
	| 'font-weight'
	| 'font-size'
	| 'line-height'
	| 'letter-spacing'
	| 'border-radius'
	| 'opacity'
export type ColourProperty = 'color' | 'border-color'

type Families = typeof CLASS_FAMILIES
// The families named after a range's step, which only a range makes.
type StepFamilyName = {
	[F in keyof Families]: Families[F]['from'] extends 'step' ? F : never
}[keyof Families]

export interface StepFamily {
	family: StepFamilyName
}
// The families named after the setting, which a range or a semantic token makes.
export type NameFamily =
	| { family: 'property'; property: TokenProperty }
	| { family: 'themeColour'; property: ColourProperty }
	| { family: Exclude<keyof Families, StepFamilyName | 'property' | 'themeColour'> }
export type ClassFamily = StepFamily | NameFamily

const sets = (property: TokenProperty): NameFamily => ({ family: 'property', property })
const ROOM: StepFamily = { family: 'room' }
const SHADOW: NameFamily = { family: 'shadow' }
const COLOUR: NameFamily = { family: 'colour' }
const SEE_THROUGH: StepFamily = { family: 'seeThrough' }
const colours = (property: ColourProperty): NameFamily => ({ family: 'themeColour', property })

interface Range {
	kind: TokenKind
	steps: readonly string[]
	// What every step is for: one sentence of intent, never a look or how the CSS does it. Plain
	// text, as the pages show it in a text block.
	description: string
	makes: readonly ClassFamily[]
}

// A range is a fixed scale of steps: `--sf-text-xl` is the range text's step xl. A theme sets the
// values; the steps are fixed.
export const TOKEN_RANGES = {
	text: {
		kind: 'length',
		steps: [
			'xs',
			'sm',
			'base',
			'lg',
			'xl',
			'2xl',
			'3xl',
			'4xl',
			'5xl',
			'6xl',
			'7xl',
			'8xl',
			'9xl',
		],
		description: 'How big text is, from smallest to largest',
		makes: [sets('font-size')],
	},
	leading: {
		kind: 'number',
		steps: ['none', 'tight', 'snug', 'normal', 'relaxed', 'loose'],
		description: 'How far apart the lines of a paragraph sit, from tightest to loosest',
		makes: [sets('line-height')],
	},
	tracking: {
		kind: 'length',
		steps: ['tight', 'normal', 'wide'],
		description: "How far apart letters sit, closer or wider than the font's own spacing",
		makes: [sets('letter-spacing')],
	},
	weight: {
		kind: 'number',
		steps: ['1', '2', '3', '4'],
		description: 'How heavy text is, from lightest to heaviest',
		makes: [sets('font-weight')],
	},
	font: {
		kind: 'text',
		steps: ['1', '2', '3', 'mono'],
		description:
			"The theme's typefaces: 1 for the page's text, 2 and 3 for the theme to use where it wants, mono for code",
		makes: [sets('font-family')],
	},
	spacing: {
		kind: 'length',
		steps: ['none', '2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
		description: 'How much room sits between and around things, from none to the most',
		makes: [ROOM],
	},
	radius: {
		kind: 'length',
		steps: ['0', '1', '2', '3', 'full'],
		description:
			"How rounded a box's corners are, from not at all (0) to fully rounded ends (full)",
		makes: [sets('border-radius')],
	},
	stroke: {
		kind: 'length',
		steps: ['1', '2', '3'],
		description: 'How thick a line is, from thinnest to thickest',
		makes: [],
	},
	shadow: {
		kind: 'shadow-shape',
		steps: ['sm', 'md', 'lg', 'xl'],
		description:
			"The shape of a box's shadow, for how far above what's beneath it the box seems, from just above (sm) to well above (xl)",
		makes: [SHADOW],
	},
	blur: {
		kind: 'length',
		steps: ['sm', 'md'],
		description: "How much a box blurs what's behind it, from a little to more",
		makes: [],
	},
	primary: {
		kind: 'color-triplet',
		steps: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
		description: "The brand colour's shades, from lightest (1) to darkest (9)",
		makes: [COLOUR],
	},
	surface: {
		kind: 'color-triplet',
		steps: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
		description:
			'The neutral shades surfaces and lines are drawn from, from the end furthest from the text colour (0) to the end nearest it (9)',
		makes: [COLOUR],
	},
	alpha: {
		kind: 'number',
		steps: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
		description:
			'How strongly one colour shows, from faint (1) to nearly solid (9), so a tint or a faint line can be drawn in it',
		makes: [SEE_THROUGH],
	},
	opacity: {
		kind: 'number',
		steps: ['1', '2', '3', '4', '5', '6', '7'],
		description:
			'How see-through a whole element is, its words and pictures included, from barely there (1) to nearly solid (7)',
		makes: [sets('opacity')],
	},
} as const satisfies Record<string, Range>

export interface Semantic {
	kind: TokenKind
	// What it's for, as a range's description.
	description: string
	makes: readonly NameFamily[]
}
type Colour = Semantic & { kind: 'color-triplet' }

// A colour role's three settings, each role's meaning being its sf-variant- class's.
const fill = (role: string): Colour => ({
	kind: 'color-triplet',
	description: `The ${role} colour as a fill: what a box in it is painted with, such as a loud button, a tint or an avatar`,
	makes: [COLOUR],
})
const ink = (role: string): Colour => ({
	kind: 'color-triplet',
	description: `The ${role} colour's lines and marks on the page, such as the line round a block or field, a tick and a coloured icon`,
	makes: [COLOUR],
})
const wordsOn = (role: string): Colour => ({
	kind: 'color-triplet',
	description: `The colour of words on a solid ${role} fill`,
	makes: [COLOUR, colours('color')],
})

// A semantic token is one setting with a meaning of its own.
export const SEMANTIC_TOKENS = {
	'--sf-fg_primary': {
		kind: 'color-triplet',
		description: 'The colour words are drawn in, unless something says otherwise',
		makes: [COLOUR, colours('color')],
	},
	'--sf-fg_inverted': {
		kind: 'color-triplet',
		description:
			'The colour of words on a fill in the text colour, such as a loud plain button',
		makes: [COLOUR, colours('color')],
	},
	'--sf-surface_page': {
		kind: 'color-triplet',
		description: "The page's own surface, which everything not raised above it sits on",
		makes: [COLOUR],
	},
	'--sf-border_color': {
		kind: 'color-triplet',
		description:
			"The colour of lines that only separate things, such as dividers, a card's edge and a table's lines",
		makes: [COLOUR, colours('border-color')],
	},
	'--sf-border_alpha': {
		kind: 'number',
		description: 'How strongly those separating lines show',
		makes: [],
	},
	'--sf-shadow': {
		kind: 'color-triplet',
		description: 'The colour shadows are drawn in',
		makes: [COLOUR],
	},
	'--sf-shadow-opacity': { kind: 'number', description: 'How strongly shadows show', makes: [] },
	'--sf-primary': fill('primary'),
	'--sf-danger': fill('danger'),
	'--sf-warning': fill('warning'),
	'--sf-success': fill('success'),
	'--sf-info': fill('info'),
	'--sf-primary_ink': ink('primary'),
	'--sf-danger_ink': ink('danger'),
	'--sf-warning_ink': ink('warning'),
	'--sf-success_ink': ink('success'),
	'--sf-info_ink': ink('info'),
	'--sf-fg_on_primary': wordsOn('primary'),
	'--sf-fg_on_danger': wordsOn('danger'),
	'--sf-fg_on_warning': wordsOn('warning'),
	'--sf-fg_on_success': wordsOn('success'),
	'--sf-fg_on_info': wordsOn('info'),
	'--sf-spacing_page': {
		kind: 'length',
		description: "The room between the screen's edges and the page's content",
		makes: [],
	},
	'--sf-width_page': {
		kind: 'length',
		description: "The widest the page's content gets",
		makes: [],
	},
	'--sf-icon_scale': {
		kind: 'number',
		description: 'How big an icon is, as a multiple of the size of the words it sits with',
		makes: [],
	},
} as const satisfies Record<`--sf-${string}`, Semantic>

type Ranges = typeof TOKEN_RANGES
export type RangeName = keyof Ranges
// Each range's names from its own steps, so `--sf-text-1` is no name.
export type TokenName =
	| { [R in RangeName]: `--sf-${R}-${Ranges[R]['steps'][number]}` }[RangeName]
	| keyof typeof SEMANTIC_TOKENS

type Semantics = typeof SEMANTIC_TOKENS
type SemanticOfKind<K extends TokenKind> = {
	[N in keyof Semantics]: Semantics[N]['kind'] extends K ? N : never
}[keyof Semantics]
// A colour with a strength of its own, a number, which it shows at unless a see-through class says
// otherwise.
export type TokenStrengths = Partial<
	Record<SemanticOfKind<'color-triplet'>, SemanticOfKind<'number'>>
>
export const STRENGTHS = {
	'--sf-border_color': '--sf-border_alpha',
} as const satisfies TokenStrengths

export interface Token {
	name: string
	kind: TokenKind
	makes: readonly ClassFamily[]
	// A range's step, for the classes made from it.
	step?: string
	strength?: string
}

const BY_NAME = new Map<string, Token>()
for (const [range, { kind, steps, makes }] of Object.entries(TOKEN_RANGES))
	for (const step of steps)
		BY_NAME.set(`--sf-${range}-${step}`, { name: `--sf-${range}-${step}`, kind, makes, step })
for (const [name, { kind, makes }] of Object.entries(SEMANTIC_TOKENS))
	BY_NAME.set(name, { name, kind, makes })
for (const [name, strength] of Object.entries(STRENGTHS)) {
	const token = BY_NAME.get(name)
	if (token) token.strength = strength
}

// The spec's token of that name, or undefined when the spec has none.
export const findToken = (name: string): Token | undefined => BY_NAME.get(name)

// The names of the classes a setting makes: a range's with `*` for its step (`sf-text-*`).
const classNames = (name: string, makes: readonly ClassFamily[], range: boolean): string[] =>
	makes.flatMap(({ family }) => {
		const { classes, from } = CLASS_FAMILIES[family]
		const end = from === 'step' ? '*' : name.slice('--sf-'.length) + (range ? '-*' : '')
		return Object.values<string>(classes).map((prefix) => prefix + end)
	})

export interface ListedToken {
	// A range's name ends in `*` (`--sf-text-*`).
	name: string
	description: string
	steps?: readonly string[]
	classes: string[]
}

// Every range and semantic token as the pages list them.
export const TOKEN_LIST: readonly ListedToken[] = [
	...Object.entries(TOKEN_RANGES).map(([range, { description, steps, makes }]) => ({
		name: `--sf-${range}-*`,
		description,
		steps,
		classes: classNames(`--sf-${range}`, makes, true),
	})),
	...Object.entries(SEMANTIC_TOKENS).map(([name, { description, makes }]) => ({
		name,
		description,
		classes: classNames(name, makes, false),
	})),
]
