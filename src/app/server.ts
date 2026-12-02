import Fastify, { type FastifyInstance } from 'fastify'
import type { Deps } from './deps.js'
import { registerWaitlist } from './waitlist.js'

export function buildServer(deps: Deps): FastifyInstance {
  const app = Fastify({ logger: deps.config.NODE_ENV !== 'test', trustProxy: true })

  app.get('/health', async () => ({ ok: true, time: deps.clock().toISO() }))

  registerWaitlist(app, deps)

  return app
}
