import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { Deps } from './deps.js'

const bodySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  whatsapp: z
    .string()
    .optional()
    .transform((v) => (v ?? '').replace(/\D/g, ''))
    .refine((d) => d === '' || (d.length >= 10 && d.length <= 13), 'WhatsApp com DDD'),
  consent: z.literal(true),
  source: z
    .string()
    .optional()
    .transform((v) => (v ?? '').trim().slice(0, 100)),
  website: z.string().optional(), // campo escondido: se vier preenchido, é robô
})

// Limite simples por IP, em memória (um único processo do app).
const LIMIT_PER_MINUTE = 5

function rateLimiter(nowMs: () => number) {
  const hits = new Map<string, { windowStart: number; count: number }>()
  return (ip: string): boolean => {
    const t = nowMs()
    const h = hits.get(ip)
    if (!h || t - h.windowStart >= 60_000) {
      if (hits.size > 10_000) hits.clear()
      hits.set(ip, { windowStart: t, count: 1 })
      return true
    }
    h.count++
    return h.count <= LIMIT_PER_MINUTE
  }
}

export function registerWaitlist(app: FastifyInstance, deps: Deps): void {
  const allow = rateLimiter(() => deps.clock().toMillis())

  app.post('/api/waitlist', { bodyLimit: 4096 }, async (req, reply) => {
    if (!allow(req.ip)) {
      return reply.code(429).send({ ok: false, error: 'Muitas tentativas. Espere um minuto e tente de novo.' })
    }
    const parsed = bodySchema.safeParse(req.body)
    if (!parsed.success) {
      return reply.code(400).send({ ok: false, error: 'Confira os campos e marque a caixa de concordância.' })
    }
    const { website, ...entry } = parsed.data
    if (website) return reply.code(201).send({ ok: true })

    try {
      const result = await deps.waitlist.add(entry)
      return reply.code(result === 'created' ? 201 : 200).send({ ok: true })
    } catch (err) {
      req.log.error(err, 'falha ao gravar inscrição na lista de espera')
      return reply.code(503).send({ ok: false, error: 'Não foi possível salvar agora. Tente de novo em alguns minutos.' })
    }
  })
}
