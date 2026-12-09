import type { Page } from '@playwright/test'
import { expect, test } from '../fixtures'
import { settle, steadyRequests } from '../helpers'

// A button that's on never looks as it does off (docs/design-system/themes/root-theme/parts.md, "Fill
// parts"): a tinted or solid one keeps its fill, so it lights up instead, and under the pointer it
// looks different again, a step towards off. Compared as drawn, the button and the room round it,
// in light and dark.

const MODES = [
	{ name: 'light', dark: false },
	{ name: 'dark', dark: true },
]

const BUTTONS = [
	{ name: 'a tinted button', classes: 'sf sf-loudness-2 sf-variant-danger sf-on-hover' },
	{ name: 'a solid button', classes: 'sf sf-loudness-3 sf-on-hover' },
	{
		name: 'a solid button of a colour',
		classes: 'sf sf-loudness-3 sf-variant-primary sf-on-hover',
	},
]

// A pixel counts as changed when a channel moves by more than this: a shade anyone can see, not
// the rounding a colour written another way gives its text.
const VISIBLE_STEP = 24
// Changed pixels that make a look different: more than the button's 1px edge alone (about 280
// here), which is all current once changed on a solid button.
const ENOUGH = 300

// The button alone on a bar, with room round it for anything drawn past its edge.
const show = (page: Page, classes: string) =>
	page.evaluate((classes) => {
		let bar = document.getElementById('being-on-case')
		if (!bar) {
			bar = document.createElement('div')
			bar.id = 'being-on-case'
			bar.className = 'sf-depth-1'
			bar.style.cssText =
				'position: fixed; inset: 20% auto auto 20%; z-index: 2147483647; padding: 48px'
			document.body.append(bar)
		}
		bar.innerHTML = `<button class="${classes}">Delete tags</button>`
	}, classes)

const drawn = async (page: Page, pointerOver: boolean) => {
	await page.mouse.move(0, 0)
	if (pointerOver) await page.hover('#being-on-case > button')
	await settle(page)
	const png = await page.locator('#being-on-case').screenshot({ animations: 'disabled' })
	return png.toString('base64')
}

// How many pixels differ visibly between two looks of the same box.
const changed = (page: Page, a: string, b: string) =>
	page.evaluate(
		async ({ a, b, step }) => {
			const pixels = async (png: string) => {
				const image = new Image()
				image.src = `data:image/png;base64,${png}`
				await image.decode()
				const canvas = document.createElement('canvas')
				canvas.width = image.width
				canvas.height = image.height
				const ctx = canvas.getContext('2d', { willReadFrequently: true })!
				ctx.drawImage(image, 0, 0)
				return ctx.getImageData(0, 0, image.width, image.height).data
			}
			const [one, two] = [await pixels(a), await pixels(b)]
			let count = 0
			for (let i = 0; i < one.length; i += 4)
				if (
					Math.abs(one[i]! - two[i]!) > step
					|| Math.abs(one[i + 1]! - two[i + 1]!) > step
					|| Math.abs(one[i + 2]! - two[i + 2]!) > step
				)
					count++
			return count
		},
		{ a, b, step: VISIBLE_STEP },
	)

for (const mode of MODES)
	test(`a button with a fill that's on doesn't look off, ${mode.name}`, async ({ page }) => {
		await steadyRequests(page)
		await page.goto('/')
		await page.evaluate(
			(dark) => document.documentElement.classList.toggle('theme-dark', dark),
			mode.dark,
		)
		await settle(page)

		for (const button of BUTTONS) {
			await show(page, button.classes)
			const off = await drawn(page, false)
			const offUnderPointer = await drawn(page, true)
			await show(page, `${button.classes} sf-on-current`)
			const on = await drawn(page, false)
			const onUnderPointer = await drawn(page, true)

			const looks = [
				['on looks as it does off', on, off],
				['under the pointer, on looks as it does off', onUnderPointer, offUnderPointer],
				["on doesn't change under the pointer", onUnderPointer, on],
			] as const
			for (const [fault, a, b] of looks) {
				const count = await changed(page, a, b)
				expect
					.soft(count, `${button.name}: ${fault} (${count} pixels differ)`)
					.toBeGreaterThan(ENOUGH)
			}
		}
	})
