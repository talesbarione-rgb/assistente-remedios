import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadConfig } from '../../src/app/deps.js'

describe('loadConfig', () => {
  it('lê a senha do serviço de um arquivo', () => {
    const file = join(mkdtempSync(join(tmpdir(), 'cfg-')), 'senha')
    writeFileSync(file, 'segredo-gerado\n')
    const c = loadConfig({ NODE_ENV: 'production', PB_SERVICE_EMAIL: 'app@servico.local', PB_SERVICE_PASSWORD_FILE: file })
    expect(c.PB_SERVICE_PASSWORD).toBe('segredo-gerado')
  })

  it('em produção, sem senha do serviço, não sobe', () => {
    expect(() => loadConfig({ NODE_ENV: 'production', PB_SERVICE_EMAIL: 'app@servico.local' })).toThrow(/PB_SERVICE/)
  })
})
