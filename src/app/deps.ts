import { readFileSync } from 'node:fs'
import type { DateTime } from 'luxon'
import { z } from 'zod'
import type { Waitlist } from '../adapters/waitlist.js'

// Um único objeto Zod: as próximas tarefas acrescentam as variáveis que precisarem.
const configSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  HOST: z.string().min(1).default('0.0.0.0'),
  PB_URL: z.string().url().default('http://127.0.0.1:8090'),
  // Conta de serviço no PocketBase (obrigatória em produção). A senha pode vir
  // direto ou de um arquivo (PB_SERVICE_PASSWORD_FILE), gerado no próprio servidor.
  PB_SERVICE_EMAIL: z.string().default(''),
  PB_SERVICE_PASSWORD: z.string().default(''),
  PB_SERVICE_PASSWORD_FILE: z.string().default(''),
})

export type Config = z.infer<typeof configSchema>

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const result = configSchema.safeParse(env)
  if (!result.success) {
    const problemas = result.error.issues
      .map((i) => `  - ${i.path.join('.') || '(raiz)'}: ${i.message}`)
      .join('\n')
    throw new Error(`Configuração inválida (variáveis de ambiente):\n${problemas}`)
  }
  const config = result.data
  if (!config.PB_SERVICE_PASSWORD && config.PB_SERVICE_PASSWORD_FILE) {
    config.PB_SERVICE_PASSWORD = readFileSync(config.PB_SERVICE_PASSWORD_FILE, 'utf8').trim()
  }
  if (config.NODE_ENV === 'production' && (!config.PB_SERVICE_EMAIL || !config.PB_SERVICE_PASSWORD)) {
    throw new Error('Configuração inválida: PB_SERVICE_EMAIL e PB_SERVICE_PASSWORD são obrigatórias em produção')
  }
  return config
}

// Os campos de adaptadores (repo, WhatsApp, etc.) entram nas tarefas que os criam.
export type Deps = {
  clock: () => DateTime
  config: Config
  waitlist: Waitlist
}
