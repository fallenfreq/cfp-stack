import js from '@eslint/js'
import json from '@eslint/json'
import markdown from '@eslint/markdown'
import stylistic from '@stylistic/eslint-plugin'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import glossaryLinks from './lint/glossaryLinks.mjs'

// The docs whose glossary words are linked (docs/README.md, "The glossary"): the clear-words pass
// adds each page as it's done, till every doc is here.
const GLOSSARY_LINKED = [
	'docs/theme-system/README.md',
	'docs/theme-system/vocabulary.md',
	'docs/theme-system/cascade-layers.md',
	'docs/theme-system/custom-properties.md',
	'docs/theme-system/tokens.md',
	'docs/theme-system/classes.md',
	'docs/theme-system/element-markers.md',
	'docs/theme-system/context-and-states.md',
	'docs/theme-system/high-contrast.md',
	'docs/theme-system/layout.md',
	'docs/theme-system/side-margins.md',
	'docs/theme-system/scroll-areas.md',
	'docs/theme-system/themes.md',
	'docs/theme-system/placing-over.md',
	'docs/theme-system/collapse.md',
	'docs/theme-system/page-format.md',
	'docs/theme-system/validator-rules.md',
	'docs/theme-system/component-blocks.md',
	'docs/theme-system/root-theme/README.md',
	'docs/theme-system/root-theme/parts.md',
	'docs/editor.md',
]

// No casts, `any` or `!`, so the types hold everywhere in the files given them. A rule's `check` is
// written as a function, not a method, as TypeScript lets a method narrow what it's given.
export const strictTypes = {
	'@typescript-eslint/no-explicit-any': 'error',
	'@typescript-eslint/no-non-null-assertion': 'error',
	'@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
	'@typescript-eslint/method-signature-style': ['error', 'property'],
}

export default defineConfig([
	globalIgnores(
		[
			'**/dist',
			'**/node_modules',
			'**/_demos',
			'./api/{client_dist,functions}',
			'**/.wrangler',
			'**/components.d.ts',
			// Generated locally, ignored by git: Playwright's output and the built component preview.
			'**/test-results',
			'**/playwright-report',
			'**/preview/out',
		],
		'Global Ignores',
	),
	{
		files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
		plugins: { js },
		extends: ['js/recommended'],
		languageOptions: { globals: globals.node },
	},
	tseslint.configs.strict,
	tseslint.configs.stylistic,
	{
		files: ['**/*.json'],
		ignores: ['tsconfig.*json'],
		plugins: { json },
		language: 'json/json',
		extends: ['json/recommended'],
	},
	{
		files: ['**/*.jsonc', '**/tsconfig.*json', '.vscode/settings.json'],
		plugins: { json },
		language: 'json/jsonc',
		extends: ['json/recommended'],
	},
	{
		files: ['**/*.md'],
		plugins: { markdown },
		// The docs use GitHub's markdown (task lists, tables); the theme system's pages start with
		// front matter (docs/README.md, "The theme system's docs").
		language: 'markdown/gfm',
		languageOptions: { frontmatter: 'yaml' },
		extends: ['markdown/recommended'],
	},
	...(GLOSSARY_LINKED.length
		? [
				{
					files: GLOSSARY_LINKED,
					plugins: { docs: { rules: { 'glossary-links': glossaryLinks } } },
					rules: { 'docs/glossary-links': 'error' },
				},
			]
		: []),
	{
		files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
		plugins: {
			'@stylistic': stylistic,
		},
		languageOptions: { parser: tseslint.parser, sourceType: 'module', globals: globals.node },
		rules: {
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-non-null-assertion': 'off',
			'@typescript-eslint/no-dynamic-delete': 'off',
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					args: 'all',
					argsIgnorePattern: '^_',
					caughtErrors: 'all',
					caughtErrorsIgnorePattern: '^_',
					destructuredArrayIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					ignoreRestSiblings: true,
				},
			],
		},
	},
	{ files: ['shared/**/*.ts', 'validator/**/*.{ts,mjs}'], rules: strictTypes },
])
