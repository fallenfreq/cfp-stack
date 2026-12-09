/// <reference types="vite/client" />

// The docs built into the site (plugins/docs.ts): each doc's path in docs/, its readers (front
// matter `for:`) and its source.
declare module 'virtual:public-docs' {
	export const publicDocs: readonly { file: string; readers: readonly string[]; source: string }[]
}
