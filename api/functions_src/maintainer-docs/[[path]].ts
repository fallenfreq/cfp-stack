import { authFromEnv } from '../../dist/auth/index.js'
import type { Envs } from '../../dist/config/envs.js'
import docs from '../../dist/maintainerDocs.json' with { type: 'json' }

// GET /maintainer-docs/index.json lists the docs only maintainers read; GET
// /maintainer-docs/<path in docs/> gives one. Admins only: anyone else is told there's nothing
// here, as for an address that doesn't exist. The docs are in this Function's bundle
// (api/scripts/maintainerDocs.ts), not among the site's files.

const notFound = () =>
	new Response('Not Found', { status: 404, headers: { 'Cache-Control': 'no-store' } })

const answer = (body: string, type: string) =>
	new Response(body, {
		headers: { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'private, no-store' },
	})

const DOCS = new Map(Object.entries(docs))

export const onRequest: PagesFunction<Envs, 'path'> = async (context) => {
	const { request, env, params } = context
	if (request.method !== 'GET' && request.method !== 'HEAD') return notFound()
	try {
		const session = authFromEnv(env).forRequest(request, (promise) =>
			context.waitUntil(promise),
		)
		const user = await session.checkedUser()
		if (!user?.roles.includes('admin')) return notFound()

		const file = [params.path ?? []].flat().join('/')
		if (file === 'index.json')
			return answer(
				JSON.stringify([...DOCS].map(([path, { title }]) => ({ file: path, title }))),
				'application/json',
			)
		const doc = DOCS.get(file)
		return doc ? answer(doc.source, 'text/markdown') : notFound()
	} catch (error) {
		console.error('Maintainer docs failed:', error)
		return new Response('Internal Server Error', { status: 500 })
	}
}
