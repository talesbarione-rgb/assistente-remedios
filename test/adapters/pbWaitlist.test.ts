import { describe, expect, it } from 'vitest'
import { pbWaitlist } from '../../src/adapters/waitlist.js'

// Roda só com um PocketBase de teste (com pb_migrations e pb_hooks):
// PB_TEST_URL, PB_TEST_EMAIL e PB_TEST_PASSWORD da conta de serviço.
const url = process.env.PB_TEST_URL
const email = process.env.PB_TEST_EMAIL ?? ''
const password = process.env.PB_TEST_PASSWORD ?? ''

describe.skipIf(!url)('pbWaitlist (PocketBase real)', () => {
  it('grava uma vez e reconhece o mesmo e-mail na segunda', async () => {
    const wl = pbWaitlist({ url: url!, email, password })
    const addr = `teste-${Date.now()}@example.com`
    const entry = { name: 'Teste', email: addr, whatsapp: '', consent: true as const, source: 'teste' }
    expect(await wl.add(entry)).toBe('created')
    expect(await wl.add(entry)).toBe('exists')
  })

  it('a conta de serviço não consegue ler a lista', async () => {
    const auth = await fetch(`${url}/api/collections/services/auth-with-password`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ identity: email, password }),
    }).then((r) => r.json() as Promise<{ token: string }>)
    const res = await fetch(`${url}/api/collections/waitlist/records`, { headers: { authorization: auth.token } })
    expect(res.status).toBe(403)
  })
})
