import Fastify, { type FastifyInstance } from 'fastify'
import type { Deps } from './deps.js'

export function buildServer(deps: Deps): FastifyInstance {
  const app = Fastify({ logger: deps.config.NODE_ENV !== 'test' })

  app.get('/health', async () => ({ ok: true, time: deps.clock().toISO() }))

  return app
}
