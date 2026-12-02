/// <reference path="../pb_data/types.d.ts" />

// Lista de espera da página de pré-lançamento.
// Só a conta de serviço do app grava; ninguém lê pela API, exceto administradores.
migrate(
  (app) => {
    const collection = new Collection({
      type: 'base',
      name: 'waitlist',
      listRule: null,
      viewRule: null,
      createRule: '@request.auth.collectionName = "services"',
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: 'text', name: 'name', required: true, max: 120 },
        { type: 'email', name: 'email', required: true },
        { type: 'text', name: 'whatsapp', max: 13, pattern: '^[0-9]*$' },
        { type: 'bool', name: 'consent', required: true },
        { type: 'text', name: 'source', max: 100 },
        { type: 'autodate', name: 'created', onCreate: true, onUpdate: false },
      ],
      indexes: ['CREATE UNIQUE INDEX idx_waitlist_email ON waitlist (email)'],
    })
    app.save(collection)
  },
  (app) => {
    app.delete(app.findCollectionByNameOrId('waitlist'))
  },
)
