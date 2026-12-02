/// <reference path="../pb_data/types.d.ts" />

// Limite de tentativas nas rotas do PocketBase (login do painel incluído).
// O PocketBase fica atrás do Caddy: confiar no X-Forwarded-For faz o limite valer
// por visitante, e não para todos juntos (o que deixaria qualquer um travar o login).
migrate((app) => {
  const settings = app.settings()
  settings.rateLimits.enabled = true
  settings.trustedProxy.headers = ['X-Forwarded-For']
  settings.trustedProxy.useLeftmostIP = false
  app.save(settings)
})
