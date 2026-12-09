---
kind: spec
for: [theme, component, content, maintainers]
---

# sf- classes

[Element markers](../glossary.md#element-marker), [context classes](../glossary.md#context-class)
and [state classes](../glossary.md#state-class) have pages of their own (element-markers.md,
context-and-states.md), and the layers' order is in cascade-layers.md. Every
[theme](../glossary.md#theme) writes its rules for a class the same way: the
[root theme](../glossary.md#root-theme)'s rules and another theme's own both go inside the
class's `@layer` block:

```css
@layer sf-bundle {
	/* a root theme's rule: its values from tokens */
	.sf-depth-1 {
		background: rgb(var(--sf-surface-0));
		box-shadow: var(--sf-shadow-md);
		border-radius: var(--sf-radius-2);
	}

	/* another theme's own rule: in the same layer; where themes nest, the nearest one wins */
	@scope (.theme-flat) {
		.sf-depth-1 {
			box-shadow: none;
			border: 1px solid rgb(var(--sf-border_color) / var(--sf-border_alpha));
		}
	}
}
```

A theme gives values through [tokens](../glossary.md#token), and chooses which CSS properties a
class sets through its own rules for the class. It uses only the spec's tokens, with no token of
its own in between for one class.

## Bundles — `sf-bundle`

A new family of [bundles](../glossary.md#bundle) joins the
[vocabulary](../glossary.md#vocabulary), in this [cascade layer](../glossary.md#cascade-layer), by
passing the second-level test (vocabulary.md, "Second-level test for bundle families").
