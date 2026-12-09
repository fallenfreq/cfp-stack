---
kind: spec
for: [theme]
---

# Themes

A [theme](../glossary.md#theme) is a set of [token](../glossary.md#token) values, plus its own
rules for classes where it needs them. It's turned on by its
[theme class](../glossary.md#theme-class), on the element it themes or an ancestor (usually
`<html>`).

```css
/* token values: no cascade layer needed, as each custom property cascades on its own */
.theme-editorial {
	--sf-primary: 30 64 175;
	--sf-primary_ink: var(--sf-primary);
}

/* its own rules for classes: they must go in the class's cascade layer, scoped to the theme */
@layer sf-bundle {
	@scope (.theme-editorial) {
		.sf-depth-1 {
			box-shadow: none;
			border-left: 4px solid rgb(var(--sf-primary));
		}
	}
}
```

A theme sets only what it changes; anything it doesn't set keeps the
[root theme](../glossary.md#root-theme)'s value, as the root theme is always active.

Where a theme is stored, and how its CSS is made, are up to the app.
