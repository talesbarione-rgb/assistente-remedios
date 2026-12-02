/// <reference path="../pb_data/types.d.ts" />

// Conta de serviço do app: só faz o que as regras de cada coleção permitirem.
// A senha nunca fica no código: vem de PB_SERVICE_EMAIL e PB_SERVICE_PASSWORD,
// presentes na primeira inicialização (no servidor, a senha é gerada lá mesmo).
migrate(
  (app) => {
    const collection = new Collection({
      type: 'auth',
      name: 'services',
      listRule: null,
      viewRule: null,
      createRule: null,
      updateRule: null,
      deleteRule: null,
      authRule: '',
      manageRule: null,
      passwordAuth: { enabled: true, identityFields: ['email'] },
      oauth2: { enabled: false },
      otp: { enabled: false },
      mfa: { enabled: false },
    })
    app.save(collection)

    const email = $os.getenv('PB_SERVICE_EMAIL')
    const password = $os.getenv('PB_SERVICE_PASSWORD')
    if (!email || !password) {
      console.log('services: PB_SERVICE_EMAIL/PB_SERVICE_PASSWORD ausentes; crie a conta de serviço pelo painel')
      return
    }
    const record = new Record(collection)
    record.setEmail(email)
    record.setPassword(password)
    app.save(record)
  },
  (app) => {
    app.delete(app.findCollectionByNameOrId('services'))
  },
)
