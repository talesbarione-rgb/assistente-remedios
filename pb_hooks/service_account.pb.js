/// <reference path="../pb_data/types.d.ts" />

// A cada início, mantém a senha da conta de serviço igual à do servidor
// (PB_SERVICE_PASSWORD, gerada em deploy/images/pb-entrypoint.sh). Assim, se o
// volume de senhas for recriado, o app volta a entrar sem intervenção manual.
// No primeiro início a coleção ainda não existe: quem cria a conta é a migração.
onBootstrap((e) => {
  e.next()
  const email = $os.getenv('PB_SERVICE_EMAIL')
  const password = $os.getenv('PB_SERVICE_PASSWORD')
  if (!email || !password) return
  try {
    const collection = e.app.findCollectionByNameOrId('services')
    let record
    try {
      record = e.app.findAuthRecordByEmail('services', email)
    } catch (_) {
      record = new Record(collection)
      record.setEmail(email)
    }
    if (!record.validatePassword(password)) {
      record.setPassword(password)
      e.app.save(record)
      console.log('conta de serviço: senha sincronizada')
    }
  } catch (_) {
    // coleção ainda não criada (primeiro início): a migração 1_services cuida disso
  }
})
