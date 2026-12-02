import { DateTime } from 'luxon'
import { loadConfig, type Deps } from './deps.js'
import { buildServer } from './server.js'

const config = loadConfig()
const deps: Deps = { clock: () => DateTime.now(), config }
const app = buildServer(deps)

for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.on(signal, () => {
    app.log.info(`${signal} recebido, encerrando`)
    app.close().then(
      () => process.exit(0),
      (err) => {
        app.log.error(err)
        process.exit(1)
      },
    )
  })
}

try {
  await app.listen({ port: config.PORT, host: config.HOST })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
