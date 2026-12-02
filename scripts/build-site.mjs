// Gera site_build/ a partir de site/, trocando {{MARCA}} e {{CONTATO}} com escape de HTML.
// Uso: MARCA="Bem Lembrado" CONTATO="contato@exemplo.com.br" node scripts/build-site.mjs
import fs from 'node:fs'
import path from 'node:path'

const vars = { MARCA: process.env.MARCA, CONTATO: process.env.CONTATO }
for (const [k, v] of Object.entries(vars)) if (!v) throw new Error(`${k} ausente`)

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const src = 'site'
const out = 'site_build'
fs.mkdirSync(out, { recursive: true })
for (const f of fs.readdirSync(out)) fs.rmSync(path.join(out, f), { recursive: true }) // esvazia sem trocar a pasta montada
for (const f of fs.readdirSync(src)) {
  let s = fs.readFileSync(path.join(src, f), 'utf8')
  if (f.endsWith('.html')) s = s.replace(/\{\{(MARCA|CONTATO)\}\}/g, (_, k) => esc(vars[k]))
  fs.writeFileSync(path.join(out, f), s)
}
console.log(`site_build: ${fs.readdirSync(out).length} arquivos`)
