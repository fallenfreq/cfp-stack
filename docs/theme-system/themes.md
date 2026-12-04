---
kind: spec
for: [theme]
---

# Themes

A theme is a set of token values plus optional class definition overrides, scoped by an
activation class on the element it themes or an ancestor (typically `<html>`).

```css
/* token settings — no layer needed (custom properties cascade per-property) */
.theme-editorial {
	--sf-primary: 30 64 175;
	--sf-primary_ink: var(--sf-primary);
}

/* class overrides — must live in the matching layer, scoped to the theme */
@layer sf-bundle {
	@scope (.theme-editorial) {
		.sf-depth-1 {
			box-shadow: none;
			border-left: 4px solid rgb(var(--sf-primary));
		}
	}
}
```

The expected case is a complete theme. A sparse theme works too, falling back to root
values for anything it doesn't override; the root theme is always active.

Storage and generation are application concerns.
