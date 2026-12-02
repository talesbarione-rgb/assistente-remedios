import { describe, expect, it } from 'vitest'
import { pbWaitlist } from '../../src/adapters/waitlist.js'

const entry = { name: 'A', email: 'a@example.com', whatsapp: '', consent: true as const, source: '' }
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

describe('pbWaitlist', () => {
  it('token vencido (PocketBase responde 403): faz login de novo e grava', async () => {
    let logins = 0
    let creates = 0
    const fetchFn = (async (url: string) => {
      if (url.endsWith('auth-with-password')) return json(200, { token: `t${++logins}` })
      creates++
      return creates === 1 ? json(403, { message: 'Only superusers can perform this action.' }) : json(200, { id: 'x' })
    }) as unknown as typeof fetch
    const wl = pbWaitlist({ url: 'http://pb', email: 'e', password: 'p', fetchFn })
    expect(await wl.add(entry)).toBe('created')
    expect(logins).toBe(2)
  })

  it('token inválido (PocketBase responde 400 sem detalhes de campo): faz login de novo e grava', async () => {
    let logins = 0
    let creates = 0
    const fetchFn = (async (url: string) => {
      if (url.endsWith('auth-with-password')) return json(200, { token: `t${++logins}` })
      creates++
      return creates === 1 ? json(400, { data: {}, message: 'Failed to create record.', status: 400 }) : json(200, { id: 'x' })
    }) as unknown as typeof fetch
    const wl = pbWaitlist({ url: 'http://pb', email: 'e', password: 'p', fetchFn })
    expect(await wl.add(entry)).toBe('created')
    expect(logins).toBe(2)
  })

  it('e-mail repetido (400 com erro no campo email) não refaz o login', async () => {
    let logins = 0
    const fetchFn = (async (url: string) =>
      url.endsWith('auth-with-password')
        ? json(200, { token: `t${++logins}` })
        : json(400, { data: { email: { code: 'validation_not_unique' } } })) as unknown as typeof fetch
    const wl = pbWaitlist({ url: 'http://pb', email: 'e', password: 'p', fetchFn })
    expect(await wl.add(entry)).toBe('exists')
    expect(logins).toBe(1)
  })

  it('renova o login antes de vencer (a cada 12 horas)', async () => {
    let now = 0
    let logins = 0
    const fetchFn = (async (url: string) =>
      url.endsWith('auth-with-password') ? json(200, { token: `t${++logins}` }) : json(200, { id: 'x' })) as unknown as typeof fetch
    const wl = pbWaitlist({ url: 'http://pb', email: 'e', password: 'p', fetchFn, now: () => now })
    await wl.add(entry)
    now = 11 * 3600_000
    await wl.add({ ...entry, email: 'b@example.com' })
    expect(logins).toBe(1)
    now = 13 * 3600_000
    await wl.add({ ...entry, email: 'c@example.com' })
    expect(logins).toBe(2)
  })
})
