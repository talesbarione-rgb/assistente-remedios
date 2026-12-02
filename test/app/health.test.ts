import { describe, expect, it } from 'vitest'
import { buildServer } from '../../src/app/server.js'
import { fakeDeps } from '../helpers/fakeDeps.js'

describe('GET /health', () => {
  it('responde 200 com ok: true quando não há agendador ainda', async () => {
    const res = await buildServer(fakeDeps()).inject({ method: 'GET', url: '/health' })
    expect(res.statusCode).toBe(200)
    expect(res.json()).toMatchObject({ ok: true })
  })
})
