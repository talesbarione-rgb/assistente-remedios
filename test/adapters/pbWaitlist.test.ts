import { describe, expect, it } from 'vitest'
import { pbWaitlist } from '../../src/adapters/waitlist.js'

// Roda só com um PocketBase de teste: PB_TEST_URL, PB_TEST_EMAIL e PB_TEST_PASSWORD.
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
})
