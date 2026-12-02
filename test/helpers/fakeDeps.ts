import { DateTime } from 'luxon'
import { loadConfig, type Deps } from '../../src/app/deps.js'
import { memoryWaitlist } from '../../src/adapters/waitlist.js'

export const FIXED_NOW = DateTime.fromISO('2026-12-01T09:00:00', { zone: 'America/Sao_Paulo' })

export function fakeDeps(overrides: Partial<Deps> = {}): Deps {
  return {
    clock: () => FIXED_NOW,
    config: loadConfig({ NODE_ENV: 'test' }),
    waitlist: memoryWaitlist(),
    ...overrides,
  }
}
