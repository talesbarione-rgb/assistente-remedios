/// <reference path="../pb_data/types.d.ts" />

// Limite de tentativas nas rotas do PocketBase (login do painel incluído).
migrate((app) => {
  const settings = app.settings()
  settings.rateLimits.enabled = true
  app.save(settings)
})
