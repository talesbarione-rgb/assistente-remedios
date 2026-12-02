import { describe, expect, it } from 'vitest'
import { buildServer } from '../../src/app/server.js'
import { memoryWaitlist } from '../../src/adapters/waitlist.js'
import { fakeDeps } from '../helpers/fakeDeps.js'

const valid = { name: 'Ana Souza', email: 'ana@example.com', whatsapp: '(11) 98888-7777', consent: true, source: 'instagram' }

function setup() {
  const waitlist = memoryWaitlist()
  const app = buildServer(fakeDeps({ waitlist }))
  const post = (body: unknown) => app.inject({ method: 'POST', url: '/api/waitlist', payload: body as object })
  return { waitlist, post }
}

describe('POST /api/waitlist', () => {
  it('guarda inscrição válida', async () => {
    const { waitlist, post } = setup()
    const res = await post(valid)
    expect(res.statusCode).toBe(201)
    expect(res.json()).toEqual({ ok: true })
    const all = await waitlist.all()
    expect(all).toHaveLength(1)
    expect(all[0]).toMatchObject({ name: 'Ana Souza', email: 'ana@example.com', whatsapp: '11988887777', consent: true, source: 'instagram' })
  })

  it('recusa sem consentimento', async () => {
    const { waitlist, post } = setup()
    const { consent: _c, ...semConsent } = valid
    expect((await post(semConsent)).statusCode).toBe(400)
    expect((await post({ ...valid, consent: false })).statusCode).toBe(400)
    expect(await waitlist.all()).toHaveLength(0)
  })

  it('mesmo e-mail duas vezes não duplica', async () => {
    const { waitlist, post } = setup()
    expect((await post(valid)).statusCode).toBe(201)
    const again = await post({ ...valid, email: ' ANA@Example.com ' })
    expect(again.statusCode).toBe(200)
    expect(again.json()).toEqual({ ok: true })
    expect(await waitlist.all()).toHaveLength(1)
  })

  it('recusa e-mail inválido', async () => {
    const { waitlist, post } = setup()
    const res = await post({ ...valid, email: 'abc' })
    expect(res.statusCode).toBe(400)
    expect(await waitlist.all()).toHaveLength(0)
  })

  it('WhatsApp e origem são opcionais', async () => {
    const { waitlist, post } = setup()
    const res = await post({ name: 'Bia', email: 'bia@example.com', consent: true })
    expect(res.statusCode).toBe(201)
    expect((await waitlist.all())[0]).toMatchObject({ whatsapp: '', source: '' })
  })

  it('recusa WhatsApp com poucos dígitos', async () => {
    const { post } = setup()
    expect((await post({ ...valid, whatsapp: '1234' })).statusCode).toBe(400)
  })

  it('campo escondido preenchido (robô) não grava, mas responde ok', async () => {
    const { waitlist, post } = setup()
    const res = await post({ ...valid, website: 'http://spam.example' })
    expect(res.statusCode).toBe(201)
    expect(await waitlist.all()).toHaveLength(0)
  })

  it('falha do banco responde 503 sem detalhes internos', async () => {
    const app = buildServer(fakeDeps({ waitlist: { add: async () => { throw new Error('pb fora') }, all: async () => [] } }))
    const res = await app.inject({ method: 'POST', url: '/api/waitlist', payload: valid })
    expect(res.statusCode).toBe(503)
    expect(res.body).not.toContain('pb fora')
  })
})

describe('limite de inscrições por IP', () => {
  it('a partir da 6ª tentativa no mesmo minuto responde 429', async () => {
    const app = buildServer(fakeDeps())
    const codes: number[] = []
    for (let i = 0; i < 6; i++) {
      const res = await app.inject({ method: 'POST', url: '/api/waitlist', payload: { ...valid, email: `p${i}@example.com` } })
      codes.push(res.statusCode)
    }
    expect(codes.slice(0, 5).every((c) => c === 201)).toBe(true)
    expect(codes[5]).toBe(429)
  })
})
