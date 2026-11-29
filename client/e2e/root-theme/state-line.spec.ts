import { expect, test } from '../fixtures'
import { settle, steadyRequests } from '../helpers'

// Where the root theme's line sits, and how picked looks (sf-system.md, "Line parts", "Fill
// parts"): the line lies over the element's 1px edge, big or small; an error's or a warning's
// wholly inside the box; a swatch alone keeps a gap. A state changes no edge but a field's, which
// goes clear under an error or warning and keeps its width. Picked looks as on does; a coloured
// chip keeps its own words.

test('the line lies over the edge, an error inside it, and only a field gives up its edge', async ({
	page,
}) => {
	await steadyRequests(page)
	await page.goto('/')
	await settle(page)

	const measured = await page.evaluate(() => {
		const host = document.createElement('div')
		host.className = 'sf-depth-0'
		document.body.append(host)
		// Words as the pixel drawn: the browser may write one colour in different syntaxes.
		const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
		const drawn = (color: string) => {
			ctx.clearRect(0, 0, 1, 1)
			ctx.fillStyle = color
			ctx.fillRect(0, 0, 1, 1)
			return ctx.getImageData(0, 0, 1, 1).data.join()
		}
		const look = (html: string) => {
			host.innerHTML = html
			const own = getComputedStyle(host.firstElementChild!)
			return {
				line: own.outlineStyle,
				offset: own.outlineOffset,
				width: own.outlineWidth,
				edge: own.borderTopColor,
				edgeWidth: own.borderTopWidth,
				fill: drawn(own.backgroundColor),
				words: drawn(own.color),
			}
		}
		const token = (name: string) => getComputedStyle(host).getPropertyValue(name).trim()
		return {
			edge: token('--sf-stroke-1'),
			gap: token('--sf-stroke-2'),
			targeted: look('<p class="sf-on-targeted">Targeted</p>'),
			targetedChip: look(
				'<button class="sf sf-chip sf-size-xs sf-on-targeted">Large</button>',
			),
			blockWithError: look('<p class="sf-is-error">Wrong</p>'),
			targetedWithError: look('<p class="sf-on-targeted sf-is-error">Wrong</p>'),
			pickedSwatch: look('<button class="sf-swatch sf-on-selected"></button>'),
			card: look('<div class="sf-depth-1 sf-loudness-1">A card</div>'),
			cardWithError: look('<div class="sf-depth-1 sf-loudness-1 sf-is-error">A card</div>'),
			chip: look('<button class="sf sf-chip sf-size-xs">Large</button>'),
			chipWithWarning: look(
				'<button class="sf sf-chip sf-size-xs sf-is-warning">Large</button>',
			),
			field: look('<input class="sf sf-field" />'),
			fieldWithError: look('<input class="sf sf-field sf-is-error" />'),
			fieldWithWarning: look('<input class="sf sf-field sf-is-warning" />'),
			pickedChip: look('<button class="sf sf-chip sf-size-xs sf-on-selected">Large</button>'),
			current: look('<button class="sf sf-chip sf-size-xs sf-on-current">Large</button>'),
			dangerChip: look('<button class="sf sf-chip sf-variant-danger">Delete</button>'),
			pickedDangerChip: look(
				'<button class="sf sf-chip sf-variant-danger sf-on-selected">Delete</button>',
			),
		}
	})

	// Over the edge on a block and on a small chip; a swatch keeps its gap.
	expect(measured.targeted.offset).toBe(`-${measured.edge}`)
	expect(measured.targetedChip.offset).toBe(`-${measured.edge}`)
	expect(measured.pickedSwatch.offset).toBe(measured.gap)
	// An error's line lies wholly inside the box, a thick one too.
	expect(measured.blockWithError.offset).toBe(`-${measured.blockWithError.width}`)
	expect(measured.targetedWithError.offset).toBe(`-${measured.targetedWithError.width}`)
	// A Card's and a chip's edge stay as they are; a field's goes clear, as wide as before.
	expect(measured.cardWithError.edge).toBe(measured.card.edge)
	expect(measured.chipWithWarning.edge).toBe(measured.chip.edge)
	for (const field of [measured.fieldWithError, measured.fieldWithWarning]) {
		expect(field.edge).toBe('rgba(0, 0, 0, 0)')
		expect(field.edgeWidth).toBe(measured.field.edgeWidth)
	}
	// Picked looks as on: its tint, edge and words, and no line; a danger chip keeps its red.
	expect(measured.pickedChip).toMatchObject({
		line: 'none',
		fill: measured.current.fill,
		edge: measured.current.edge,
		words: measured.current.words,
	})
	expect(measured.pickedChip.fill).not.toBe(measured.chip.fill)
	expect(measured.pickedDangerChip.words).toBe(measured.dangerChip.words)
})

test("a picked swatch's line stays full under the pointer; another swatch's is a faint hint", async ({
	page,
}) => {
	await steadyRequests(page)
	await page.goto('/')
	await settle(page)
	await page.evaluate(() => {
		const host = document.createElement('div')
		host.className = 'sf-depth-0'
		host.style.cssText = 'position: fixed; inset: 40px auto auto 40px; display: flex; gap: 16px'
		host.innerHTML =
			'<button id="picked" class="sf-swatch sf-on-hover sf-on-selected" style="width: 24px; height: 24px; background: teal"></button>'
			+ '<button id="other" class="sf-swatch sf-on-hover" style="width: 24px; height: 24px; background: teal"></button>'
		document.body.append(host)
	})
	const line = (id: string) =>
		page.locator(`#${id}`).evaluate((el) => getComputedStyle(el).outlineColor)

	const resting = await line('picked')
	await page.locator('#picked').hover()
	expect(await line('picked')).toBe(resting)
	await page.locator('#other').hover()
	expect(await line('other')).toMatch(/^rgba\(.*, 0\.5\)$/)
})

test("a picked swatch's line and focus ring stay off the next swatch; a colour shown in a button doesn't grow it", async ({
	page,
}) => {
	await steadyRequests(page)
	await page.goto('/')
	await settle(page)
	const measured = await page.evaluate(() => {
		const host = document.createElement('div')
		host.className = 'sf-depth-0'
		host.style.cssText =
			'position: fixed; inset: 40px auto auto 40px; display: flex; gap: var(--sf-spacing-2xs)'
		host.innerHTML =
			'<button id="picked" class="sf-swatch sf-on-selected" style="width: 24px; height: 24px"></button>'
			+ '<button id="next" class="sf-swatch" style="width: 24px; height: 24px"></button>'
			+ '<button id="shows" class="sf"><span class="sf-swatch" style="display: block; width: 16px; height: 16px"></span></button>'
		document.body.append(host)
		const picked = host.querySelector('#picked')!
		const own = getComputedStyle(picked)
		const line = parseFloat(own.outlineOffset) + parseFloat(own.outlineWidth)
		const ring = line + parseFloat(own.getPropertyValue('--sf-stroke-2'))
		const shows = host.querySelector<HTMLElement>('#shows')!
		const swatchIn = shows.firstElementChild!.getBoundingClientRect()
		const button = shows.getBoundingClientRect()
		const padding = getComputedStyle(shows)
		return {
			apart:
				host.querySelector('#next')!.getBoundingClientRect().left
				- picked.getBoundingClientRect().right,
			line,
			ring,
			// The button holds just the colour and its own padding and edge.
			buttonGrows:
				button.width
				- swatchIn.width
				- parseFloat(padding.paddingLeft)
				- parseFloat(padding.paddingRight)
				- parseFloat(padding.borderLeftWidth)
				- parseFloat(padding.borderRightWidth),
		}
	})
	expect(measured.line).toBeGreaterThan(0)
	expect(measured.ring).toBeLessThan(measured.apart)
	expect(measured.buttonGrows).toBe(0)
})
