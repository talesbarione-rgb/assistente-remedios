# Assistente de remédios para idosos no WhatsApp — Plano de construção

> **Para quem for executar (agentes):** SUB-SKILL OBRIGATÓRIA: use superpowers:subagent-driven-development para executar este plano tarefa por tarefa (método escolhido pelo Tales em 1/12/2026: cada etapa com revisão). Os passos usam caixas (`- [ ]`) para acompanhar o progresso.

**Objetivo:** construir a primeira versão do assistente que lembra o idoso dos remédios pelo WhatsApp, confirma a tomada, avisa a família, inclui a cuidadora por turno, verifica golpes e cobra assinatura no cartão; mais a página de espera e os vídeos dos anúncios.

**Arquitetura:** um serviço Node.js em TypeScript (Fastify) concentra as regras, o agendador que roda a cada minuto e os webhooks do WhatsApp e do Asaas. O PocketBase guarda os dados e faz o login da família, como no app da Priscila. A área da família é um app React que fala com o PocketBase e com o serviço. As regras ficam em funções puras em `src/domain/`, testadas sem rede; tudo que fala com o mundo de fora fica em `src/adapters/`, atrás de interfaces.

**Tecnologia:** Node.js 22, TypeScript, Fastify, Luxon (fusos), Zod (validação), Vitest; PocketBase (última versão estável); React + Vite; Docker Compose + Caddy num VPS próprio na Hostinger; WhatsApp Cloud API (versão da Graph API fixada em `WA_API_VERSION`); Asaas Checkout com `chargeTypes: ["RECURRENT"]`; voz e IA atrás de interfaces, com o provedor escolhido por quem constrói.

**Spec:** documento aprovado "Desenho do produto — Assistente de remédios para idosos no WhatsApp", https://claude.ai/artifact/6EFjuAxR6hpRqSHucYirsk. A Tarefa 1 salva uma cópia em `docs/superpowers/specs/2026-12-01-assistente-remedios-design.md`. Quem executa lê os dois.

---

## Calendário (para o Tales)

Sessões de cerca de 1 hora, 3 vezes por semana, à noite. Nas sessões, você resolve contas, aprovações e testes no celular; a construção do código eu faço durante a sessão, e você confere.

| Semana | Sessões | Você | Construção |
| --- | --- | --- | --- |
| 1 a 4/12 | 2 | Contador (empresa), nome e domínio, GitHub, rede liberada, VPS, testar concorrentes | Tarefas 1 e 2 (base, servidor, página de espera no ar) |
| 7 a 11/12 | 3 | Chip novo da marca, conta Meta com número de teste | Tarefas 3 a 7 (dados, agenda, dose, cuidadora, mensagens) |
| 14 a 17/12 | 2 a 3 | Aprovar modelos de mensagem; roteiros dos vídeos | Tarefas 8 a 10 (WhatsApp, respostas, ativação); modelos enviados à Meta |
| 18 a 30/12 | 0 | Viagem | Nada. Correm sozinhos: abertura da empresa e aprovação dos modelos |
| 4 a 8/1 | 3 | Verificação da Meta e conta Asaas, se o CNPJ saiu | Tarefas 11 e 12 (orquestração, voz) |
| 11 a 15/1 | 3 | Advogado: termos e privacidade | Tarefas 13 a 15 (golpes, resumo, cobrança) |
| 18 a 22/1 | 3 | Gravar as telas e a voz dos vídeos | Tarefas 16 a 18 (área da família, Plus, saúde); V3 edição |
| 25/1 a 5/2 | 3 a 6 | Beta com 3 a 5 idosos conhecidos; autorizar os anúncios | Tarefa 19 (beta); V4 anúncios |

Primeiras famílias pagantes: fevereiro de 2027, como no documento.

## Fase 0 — Antes de construir (tarefas do Tales)

- [x] **Sessão 1:** liberar a instalação de pacotes nas configurações de rede do claude.ai (hoje está bloqueada, e sem isso não dá para instalar as bibliotecas). Vale para conversas novas.
- [x] **Sessão 1:** conectar o GitHub ao claude.ai e criar um repositório privado `assistente-remedios`. Sem isso, o código não sobrevive entre uma conversa e outra.
- [ ] **Sessão 1:** pedir ao contador a abertura da empresa (sociedade limitada de um sócio só, Simples Nacional, atividade de software). Pergunte o prazo.
- [ ] **Sessão 1:** escolher o nome da marca (posso sugerir opções) e registrar o domínio `.com.br`. O nome aparece no WhatsApp do idoso.
- [ ] **Sessão 1:** testar o Remedinho (5 dias grátis, sem cartão) e a Tia Médica (grátis) no seu WhatsApp, por 15 minutos, e anotar o que incomoda.
- [ ] **Sessão 2:** contratar um VPS pequeno na Hostinger, só para este produto (os dados de saúde ficam separados dos da clínica da Priscila). Posso fazer pela conexão da Hostinger, com a sua autorização para a compra.
- [ ] **Sessão 3:** comprar um chip novo, só para a marca. Esse número não pode estar em uso no aplicativo do WhatsApp.
- [ ] **Sessão 3:** criar o portfólio empresarial na Meta e um app em developers.facebook.com com o produto WhatsApp. O número de teste da Meta funciona antes do CNPJ.
- [ ] **Quando o CNPJ sair:** verificar a empresa na Meta, registrar o número da marca e o nome de exibição, abrir a conta Asaas PJ e configurar a nota fiscal automática.
- [ ] **Antes do beta:** advogado escreve ou revisa a política de privacidade e os termos de uso.

## Regras que valem em todas as tarefas

- Língua: português do Brasil em todo texto visível.
- O assistente nunca sugere nem muda dose e nunca fala como médico. Dúvida sobre remédio: "vale perguntar ao seu médico".
- Nunca infantilizar: chamar o idoso pelo nome e pela forma de tratamento cadastrada ("Dona Maria", "Seu João" ou só o nome). Nada de "vovô", "vovó" ou diminutivos, a menos que a família peça.
- Frases curtas e claras; áudio com voz calma e um pouco mais lento que o normal.
- Não encher a família de mensagens: a confirmação de cada dose vem desligada por padrão.
- Adiar: 15 minutos, no máximo 2 vezes; adiar conta como resposta. Aviso à família: 30 minutos depois de um lembrete sem resposta. Mensagem não entregue conta como sem resposta.
- Remédio acabando: aviso faltando 7 dias. Resumo semanal: domingo.
- Golpes: resposta em até 1 minuto; os vereditos são "parece golpe", "pode ser golpe" ou "não achei sinal de golpe"; nunca garantir que algo é seguro; até 30 checagens por mês por idoso.
- Urgência (dor no peito, falta de ar, queda): resposta fixa orientando ligar para o 192, e aviso à família na hora.
- Até 3 familiares e até 2 cuidadoras por idoso. A cuidadora recebe só no horário de trabalho dela e pode confirmar ("Ela tomou" / "Ele tomou").
- Planos: Básico R$ 29,90 e Plus R$ 39,90 por mês, por idoso; 7 dias grátis; só cartão; cancela quando quiser, sem multa.
- Cartão recusado: 7 dias de lembretes normais, com avisos à família; depois, pausa, com uma mensagem educada ao idoso.
- Dados apagados em 14 dias sem aceite e em 30 dias após o cancelamento.
- Só a API oficial do WhatsApp. Lembretes como modelos de "utilidade", sem nenhuma oferta.
- Toda pessoa que recebe mensagens (idoso, cuidadora, familiar) ativa pelo próprio link e envia a primeira mensagem; nunca escrevemos primeiro para um número que só a família informou. Decisão deste plano: a regra do documento vale também para os familiares.
- **Achado deste plano:** modelos de mensagem do WhatsApp aceitam imagem, vídeo, GIF ou documento no cabeçalho, mas não áudio. Por isso o lembrete só vai com áudio quando a janela de 24 horas está aberta (o idoso respondeu nas últimas 24 horas). Fora dela, vai o modelo de texto com botões. Quem responde todo dia recebe áudio em quase todos os lembretes.
- Enviar à IA o mínimo: nunca o nome completo nem o telefone do idoso.
- Nada com o nome ou o CRM do Tales. Nada de depoimentos inventados nos anúncios; a demonstração usa dados fictícios e diz que é demonstração. Nenhuma promessa de resultado de saúde nos anúncios.
- Fuso: vem da cidade e da UF do idoso.
- Rotinas da primeira versão: todo dia ou em dias da semana escolhidos. Remédio "se precisar" não tem lembrete.

## Pontos de atenção na revisão

1. **Servidor reiniciado ou fora do ar num horário de remédio:** lembretes atrasados até 20 minutos saem assim que o servidor volta; mais antigos viram `skipped_outage` e geram alerta para o Tales, nunca uma rajada de lembretes velhos. Teste na Tarefa 4.
2. **WhatsApp entregando o mesmo webhook duas vezes** (a Meta reenvia quando demora a resposta): o mesmo `waMessageId` só é processado uma vez, para não confirmar nem avisar em dobro. Teste na Tarefa 8.
3. **Turno que vira a noite e idoso em outro fuso:** turno de 19:00 a 07:00 cobre a madrugada do dia seguinte; um idoso em Manaus recebe às 8h de Manaus. Testes nas Tarefas 4 e 6.
4. **Botão de um lembrete antigo:** "Tomei" de um lembrete de ontem confirma a dose de ontem, não a mais recente; "Tomei" depois do aviso à família confirma e avisa a família, com calma, que ficou tudo certo. Teste na Tarefa 5.
5. **Link de ativação usado de outro número:** o código só vale para o número cadastrado; de outro número, a pessoa recebe uma explicação e nada é ativado. Teste na Tarefa 10.

---

## Estrutura de arquivos

```
src/
  domain/            regras puras, sem rede
    types.ts         tipos compartilhados (Tarefa 3)
    time.ts          fusos e horário local
    schedule.ts      horários que vencem e recuperação após queda
    dose.ts          estado de cada dose: adiar, confirmar, avisar
    shift.ts         turno da cuidadora
    copy.ts          textos fixos e regras de tom
    templates.ts     catálogo dos modelos de mensagem da Meta
    outbound.ts      monta cada mensagem (modelo ou interativa com áudio)
    interpret.ts     entende respostas, botões, urgência e pedidos de golpe
    activation.ts    códigos de ativação, aceite e retenção de dados
    stock.ts         contagem da caixa
    weekly.ts        resumo semanal
    scam.ts          verificador de golpes
    billing.ts       estados da assinatura
    appointments.ts  lembretes de consultas e exames (Plus)
  adapters/
    repo.ts          interface Repo
    memoryRepo.ts    Repo em memória para testes
    pbRepo.ts        Repo no PocketBase
    whatsapp.ts      Cloud API, assinatura do webhook, leitura de eventos
    voice.ts         texto para voz e voz para texto
    llm.ts           IA para respostas soltas e golpes
    asaas.ts         checkout, cancelamento, token do webhook
  app/
    deps.ts          dependências injetadas e configuração
    executor.ts      transforma ações do domínio em envios
    tick.ts          agendador de minuto em minuto
    inbound.ts       trata mensagens recebidas
    server.ts        rotas HTTP
    main.ts          sobe servidor e agendador
pb_migrations/       coleções do PocketBase
web/                 área da família (React + Vite)
site/                página de espera
scripts/             envio dos modelos à Meta, relatório de custo, deploy
deploy/              docker-compose.yml, Caddyfile, Dockerfile do PocketBase
```

---

### Tarefa 1: Base do projeto

**Arquivos:**
- Criar: `package.json`, `tsconfig.json`, `vitest.config.ts`, `src/app/server.ts`, `src/app/main.ts`, `src/app/deps.ts`, `.github/workflows/ci.yml`, `deploy/docker-compose.yml`, `.env.example`, `docs/superpowers/specs/2026-12-01-assistente-remedios-design.md`
- Teste: `test/app/health.test.ts`

**Interfaces:**
- Produz: `buildServer(deps: Deps): FastifyInstance`; `type Deps = { repo: Repo; clock: () => DateTime; config: Config; ... }` (os campos de adaptadores entram nas tarefas que os criam); `Config` lido de variáveis de ambiente com Zod.

- [ ] **Passo 1: Exportar o documento aprovado** para `docs/superpowers/specs/2026-12-01-assistente-remedios-design.md` (exportação em markdown do Claude Docs). O repositório já existe, com este plano.
- [ ] **Passo 2: Escrever o teste que falha**

```ts
it('GET /health responde 200 com ok: true quando não há agendador ainda', async () => {
  const res = await buildServer(fakeDeps()).inject({ method: 'GET', url: '/health' })
  expect(res.statusCode).toBe(200)
  expect(res.json()).toMatchObject({ ok: true })
})
```

- [ ] **Passo 3: Rodar** `npx vitest run test/app/health.test.ts` → FALHA (módulo não existe).
- [ ] **Passo 4: Implementar** `buildServer` com a rota `/health`, `main.ts` lendo `PORT`, `Config` com Zod, e `deploy/docker-compose.yml` com os serviços `pocketbase`, `app` e `caddy`. O CI roda `npm ci && npm run typecheck && npm test`.
- [ ] **Passo 5: Rodar** `npm test` → PASSA; `docker compose -f deploy/docker-compose.yml up -d` sobe o PocketBase local.
- [ ] **Passo 6: Commit** `chore: base do projeto`.

### Tarefa 2: Servidor no ar e página de espera

**Arquivos:**
- Criar: `site/index.html`, `site/obrigado.html`, `pb_migrations/1_waitlist.js`, `deploy/Caddyfile`, `scripts/deploy.sh`
- Modificar: `src/app/server.ts`
- Teste: `test/app/waitlist.test.ts`

**Interfaces:**
- Produz: `POST /api/waitlist` com corpo `{ name: string; email: string; whatsapp?: string; consent: true; source?: string }`; coleção `waitlist` com `email` único.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('guarda inscrição válida', ...)                      // 201; repo tem 1 registro
it('recusa sem consentimento', ...)                     // consent ausente ou false -> 400
it('mesmo e-mail duas vezes não duplica', ...)          // segunda chamada -> 200; repo tem 1 registro
it('recusa e-mail inválido', ...)                       // 'abc' -> 400
```

- [ ] **Passo 2: Rodar** → FALHA.
- [ ] **Passo 3: Implementar** a rota com Zod e a página. A página explica o produto em 3 linhas, mostra uma tela fictícia da conversa e pede nome, e-mail e WhatsApp, com a caixa obrigatória: "Concordo em receber contato sobre o lançamento. Meus dados não serão compartilhados." Sem nome nem CRM do Tales. Guardar `source` a partir do parâmetro `utm_source`.
- [ ] **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Publicar** no VPS: Caddy com HTTPS para `{DOMINIO}` (site e API) e `pb.{DOMINIO}` (painel do PocketBase, com verificação em duas etapas para o administrador), backup diário do PocketBase pelo agendamento de backups dele, criptografado antes de sair do servidor, e só as portas 80 e 443 abertas. Verificar: `curl -sI https://{DOMINIO}` → 200; uma inscrição real aparece no painel.
- [ ] **Passo 6: Commit** `feat: página de espera no ar`.

### Tarefa 3: Dados

**Arquivos:**
- Criar: `src/domain/types.ts`, `src/adapters/repo.ts`, `src/adapters/memoryRepo.ts`, `src/adapters/pbRepo.ts`, `pb_migrations/2_core.js`
- Teste: `test/adapters/repo.contract.test.ts`

**Interfaces:**
- Produz (em `types.ts`):

```ts
type Pronoun = 'ela' | 'ele'
type Elder = { id: string; familyId: string; name: string; address: string; pronoun: Pronoun
  phone: string /* E.164 */; city: string; uf: string; tz: string
  status: 'pending' | 'active' | 'paused' | 'stopped'; plan: 'basico' | 'plus'
  activatedAt?: string; consentAt?: string; lastInboundAt?: string; createdAt: string }
type Medication = { id: string; elderId: string; name: string; doseText: string
  times: string[] /* 'HH:mm' */; weekdays: number[] /* 1=seg ... 7=dom */
  unitsPerDose: number; boxQty: number; stockUnits: number; stockAlertedAt?: string; approvedAt?: string }
type Contact = { id: string; familyId: string; elderId: string; name: string; phone: string
  role: 'responsible' | 'relative'; notifyEachDose: boolean; notifyScam: boolean; activatedAt?: string }
type Shift = { weekday: number; start: string; end: string } // end <= start: termina no dia seguinte
type Caregiver = { id: string; elderId: string; name: string; phone: string; shifts: Shift[]
  activatedAt?: string; elderConsentAt?: string }
type DoseStatus = 'awaiting' | 'snoozed' | 'confirmed' | 'refused' | 'ran_out' | 'escalated' | 'resolved' | 'skipped_outage'
type Dose = { id: string; elderId: string; slotAtUtc: string; medicationIds: string[]; status: DoseStatus
  snoozes: number; lastSentAtUtc?: string; nextReminderAtUtc?: string
  respondedBy?: 'elder' | 'caregiver'; respondedAtUtc?: string; escalatedAtUtc?: string }
```

- Produz (em `repo.ts`): `interface Repo` com, no mínimo, `listActiveElders()`, `getElder(id)`, `findElderByPhone(phone)`, `listMedications(elderId)`, `saveMedication(m)`, `listContacts(elderId)`, `listCaregivers(elderId)`, `findRecipientByPhone(phone): Promise<{ kind: 'elder'|'caregiver'|'contact'; id: string } | null>`, `listOpenDoses(elderId)`, `getDose(id)`, `existingSlotKeys(elderId, sinceUtc): Promise<Set<string>>`, `saveDose(d)`, `markInboundProcessed(waMessageId): Promise<boolean>` (true só na primeira vez), `saveElder(e)`, `deleteElderData(elderId)`, `deleteFamilyData(familyId)`, `recordHeartbeat(atUtc)`, `lastHeartbeat()`. Tarefas seguintes acrescentam métodos e os testam no mesmo arquivo de contrato.

- [ ] **Passo 1: Escrever o teste de contrato que falha**, rodando a mesma bateria contra `memoryRepo` sempre e contra `pbRepo` quando `PB_TEST_URL` existir:

```ts
it('markInboundProcessed devolve true na primeira vez e false na segunda', ...)
it('existingSlotKeys devolve as chaves das doses salvas desde a data pedida', ...)
it('findRecipientByPhone acha idoso, cuidadora e familiar pelo telefone E.164', ...)
it('deleteElderData apaga remédios, doses e cuidadoras do idoso, e mantém a conta da família', ...)
```

- [ ] **Passo 2: Rodar** → FALHA.
- [ ] **Passo 3: Implementar** os tipos, o `memoryRepo` e o `pbRepo`. Migrações do PocketBase com as coleções `families` (auth), `elders`, `medications`, `contacts`, `caregivers`, `doses`, `activations`, `consents`, `inbound_seen` (índice único em `wa_message_id`), `outbound` (status de entrega), `scam_checks`, `subscriptions`, `appointments`, `heartbeats` e `waitlist`. Regras de acesso: a família só lê e escreve registros com `family = @request.auth.id`; `doses`, `inbound_seen`, `outbound`, `scam_checks` e `heartbeats` só o serviço acessa.
- [ ] **Passo 4: Rodar** → PASSA nos dois repositórios.
- [ ] **Passo 5: Commit** `feat: modelo de dados e repositórios`.

### Tarefa 4: Agenda

**Arquivos:**
- Criar: `src/domain/time.ts`, `src/domain/schedule.ts`
- Teste: `test/domain/schedule.test.ts`

**Interfaces:**
- Consome: `Elder`, `Medication` (Tarefa 3).
- Produz: `tzFromUf(uf: string, city: string): string`; `type Slot = { elderId: string; slotAtUtc: string; medicationIds: string[] }`; `slotKey(elderId: string, slotAtUtc: string): string`; `computeSlots(elder: Elder, meds: Medication[], nowUtc: DateTime, existing: Set<string>, catchUpMinutes = 20): { due: Slot[]; skipped: Slot[] }`.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('junta num só horário os remédios marcados para a mesma hora', ...)   // 2 remédios às 08:00 -> 1 slot, 2 ids
it('respeita os dias da semana', ...)                                     // weekdays [1,3,5] numa terça -> nenhum slot
it('não repete horário que já tem dose salva', ...)                       // existing contém a chave -> due vazio
it('idoso em America/Manaus recebe às 08:00 de Manaus', ...)              // slotAtUtc === '...T12:00:00.000Z'
it('após queda, horário de 15 min atrás sai; o de 25 min atrás vira skipped', ...)
it('não cria horários anteriores à ativação do idoso ou à aprovação do remédio', ...)
it('tzFromUf: SP -> America/Sao_Paulo; AM -> America/Manaus; AC -> America/Rio_Branco; Fernando de Noronha -> America/Noronha', ...)
```

- [ ] **Passo 2: Rodar** → FALHA.
- [ ] **Passo 3: Implementar** com Luxon: olhar as últimas 24 horas no fuso do idoso, só remédios com `approvedAt`, só idosos `active`. `tzFromUf` usa uma tabela UF→fuso, mais a exceção de Fernando de Noronha.
- [ ] **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: agenda de horários com fuso e recuperação após queda`.

### Tarefa 5: Estado da dose

**Arquivos:**
- Criar: `src/domain/dose.ts`
- Teste: `test/domain/dose.test.ts`

**Interfaces:**
- Consome: `Dose`, `Slot`.
- Produz:

```ts
const SNOOZE_MINUTES = 15, MAX_SNOOZES = 2, ESCALATE_AFTER_MINUTES = 30
type DoseResponse = { by: 'elder' | 'caregiver'; kind: 'taken' | 'snooze' | 'refuse' | 'ran_out' }
type FamilyReason = 'no_response' | 'refused' | 'ran_out' | 'confirmed_late' | 'urgent' | 'not_activated'
  | 'stock_low' | 'scam' | 'payment_failed' | 'payment_paused' | 'elder_stopped'
type Action =
  | { type: 'send_reminder'; doseId: string; to: 'elder' | 'elder_and_caregivers'; allowSnooze: boolean }
  | { type: 'notify_family'; elderId: string; reason: FamilyReason; doseId?: string; detail?: string }
  | { type: 'reply_elder'; elderId: string; copy: CopyKey; vars?: Record<string, string> }
  | { type: 'apply_stock'; medicationIds: string[] }
  | { type: 'alert_owner'; detail: string }
newDose(slot: Slot, nowUtc: DateTime): { dose: Dose; actions: Action[] }
onTick(dose: Dose, nowUtc: DateTime): { dose: Dose; actions: Action[] }
onResponse(dose: Dose, r: DoseResponse, nowUtc: DateTime): { dose: Dose; actions: Action[] }
skippedDose(slot: Slot): { dose: Dose; actions: Action[] } // status skipped_outage + alert_owner
```

(`CopyKey` vem da Tarefa 7; até lá, um union de strings em `types.ts`.)

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('nova dose envia ao idoso e às cuidadoras no turno, com botão de adiar', ...) // to 'elder_and_caregivers', allowSnooze true
it('adiar agenda novo lembrete 15 min depois e conta 1 adiamento', ...)
it('após 2 adiamentos, o lembrete vem sem botão de adiar', ...)                  // allowSnooze false
it('30 min sem resposta ao último lembrete avisa a família uma vez só', ...)     // notify_family no_response; status escalated; segundo tick sem ação
it('adiar recomeça o relógio dos 30 min', ...)                                    // adia aos 10 min; aviso só 30 min após o novo lembrete
it('confirmação da cuidadora fecha a dose e o idoso não recebe mais nada', ...)   // respondedBy caregiver; onTick sem ações
it('Tomei depois do aviso confirma e avisa a família que deu tudo certo', ...)   // notify_family confirmed_late
it('Tomei de um lembrete antigo confirma a dose certa', ...)                      // onResponse na dose de ontem; dose de hoje intacta
it('recusa e remédio acabou avisam a família na hora', ...)                       // reasons refused / ran_out
it('confirmar aplica a contagem da caixa', ...)                                   // apply_stock com os ids da dose
```

- [ ] **Passo 2: Rodar** → FALHA.
- [ ] **Passo 3: Implementar** como funções puras sobre `Dose`. A cuidadora recebe só o primeiro lembrete de cada horário; o aviso por falta de resposta vai só à família; resposta a dose já `confirmed` é ignorada sem ação.
- [ ] **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: regras de adiar, confirmar e avisar`.

### Tarefa 6: Turno da cuidadora

**Arquivos:**
- Criar: `src/domain/shift.ts`
- Teste: `test/domain/shift.test.ts`

**Interfaces:**
- Consome: `Caregiver`, `Shift`.
- Produz: `isOnShift(shifts: Shift[], localNow: DateTime): boolean`; `caregiversOnShift(caregivers: Caregiver[], nowUtc: DateTime, tz: string): Caregiver[]` (só as com `activatedAt` e `elderConsentAt`).

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('turno de segunda 08:00-18:00 cobre segunda 12:00 e não cobre 18:00', ...)
it('turno de segunda 19:00-07:00 cobre terça 03:00', ...)
it('cuidadora sem ativação ou sem o aceite do idoso não recebe', ...)
it('usa o fuso do idoso, não o do servidor', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: turno da cuidadora`.

### Tarefa 7: Textos, modelos e montagem das mensagens

**Arquivos:**
- Criar: `src/domain/copy.ts`, `src/domain/templates.ts`, `src/domain/outbound.ts`
- Teste: `test/domain/outbound.test.ts`

**Interfaces:**
- Consome: `Elder`, `Medication`, `Caregiver`, `FamilyReason`.
- Produz:
  - `COPY` com os textos fixos: botões "Tomei", "Lembrar em 15 min", "Ela tomou", "Ele tomou", "Ligar para ela", "Ligar para ele", "Resolvido", "Aceito", "Comprei"; ativação "Quero ativar meus lembretes"; dúvida "vale perguntar ao seu médico"; urgência "Se for urgente, ligue agora para o 192. Já avisei sua família." Também ficam aqui, escritos por quem constrói dentro das regras de tom, os textos de apresentação com aceite, link usado de outro número, agradecimento sem dose aberta, ajuda, despedida, pausa por pagamento e limite de checagens de golpe.
  - `type CopyKey = keyof typeof COPY`.
  - `daDo(p: Pronoun): 'da' | 'do'`; `medList(meds: Medication[]): string` ("Losartana 50 mg e Metformina 850 mg").
  - `assertRespectful(text: string): void`: lança erro se o texto tiver "vovô", "vovó", "vozinha", "velhinho" ou diminutivo do nome cadastrado.
  - `TEMPLATES`: catálogo com nome, categoria `UTILITY`, corpo e botões, enviado à Meta pela Tarefa 8:

| Nome | Corpo | Botões |
| --- | --- | --- |
| `lembrete_idoso` | Olá, {{1}}. Está na hora do remédio: {{2}}. Me avise quando tomar. | Tomei · Lembrar em 15 min |
| `lembrete_idoso_final` | Olá, {{1}}. Ainda falta o remédio das {{2}}: {{3}}. Me avise quando tomar. | Tomei |
| `lembrete_cuidadora_ela` / `_ele` | Hora do remédio {{1}}: {{2}}. Me avise quando ela/ele tomar. | Ela tomou / Ele tomou |
| `aviso_sem_resposta_ela` / `_ele` | Aviso: {{1}} não respondeu ao lembrete das {{2}} ({{3}}). Vale ligar para confirmar. | Ligar para ela/ele (URL `https://{DOMINIO}/ligar/{{1}}`) · Resolvido |
| `aviso_familia` | Aviso sobre {{1}}: {{2}} | — |
| `remedio_acabando` | O {{1}} de {{2}} deve acabar em cerca de {{3}} dias. Avise quando comprar. | Comprei |
| `resumo_semanal` | Resumo da semana de {{1}}: {{2}} de {{3}} doses confirmadas. {{4}} | — |
| `lembrete_consulta` | Lembrete: {{1}} tem {{2}} em {{3}}, às {{4}}, em {{5}}. {{6}} | — |

  - `isWindowOpen(lastInboundAtUtc: string | undefined, nowUtc: DateTime): boolean` (24 horas).
  - `type OutboundMessage = { kind: 'template'; name: TemplateName; vars: string[]; payloads: string[] } | { kind: 'interactive'; body: string; buttons: { id: string; title: string }[]; withAudio: boolean } | { kind: 'text'; body: string }`.
  - `buildElderReminder(elder: Elder, meds: Medication[], doseId: string, allowSnooze: boolean, nowUtc: DateTime): OutboundMessage`.
  - `buildCaregiverReminder(elder: Elder, meds: Medication[], doseId: string): OutboundMessage`.
  - `buildFamilyNotice(elder: Elder, reason: FamilyReason, ctx: { doseId?: string; slotLocal?: string; meds?: Medication[]; detail?: string; callToken?: string }): OutboundMessage`.
  - Formato dos `payloads` e dos `id` de botão: `TOMEI:<doseId>`, `ADIAR:<doseId>`, `CUIDOU:<doseId>`, `RESOLVIDO:<doseId>`, `ACEITO:<activationId>`, `COMPREI:<medicationId>`.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('janela fechada: lembrete do idoso é o modelo lembrete_idoso, sem áudio', ...)
it('janela aberta: lembrete do idoso é interativo, com áudio e botões Tomei e Lembrar em 15 min', ...)
it('sem adiar: só o botão Tomei', ...)
it('cuidadora: "Hora do remédio da Dona Maria: Losartana 50 mg" e botão "Ela tomou"', ...)
it('idoso com pronome ele usa "do" e "Ele tomou"', ...)
it('nenhum texto gerado tem vovó, vovô ou diminutivo', ...)        // percorre todas as mensagens com assertRespectful
it('todo modelo começa e termina com texto fixo, nunca com variável', ...)  // regra da Meta
it('botões cabem no limite de 20 caracteres', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: textos e montagem das mensagens`.

### Tarefa 8: WhatsApp

**Arquivos:**
- Criar: `src/adapters/whatsapp.ts`, `scripts/submit-templates.ts`
- Modificar: `src/app/server.ts`, `src/app/deps.ts`
- Teste: `test/adapters/whatsapp.test.ts`, `test/app/webhook.test.ts`

**Interfaces:**
- Consome: `OutboundMessage`, `TEMPLATES`, `Repo.markInboundProcessed`.
- Produz:

```ts
interface WhatsAppClient {
  send(to: string, msg: OutboundMessage): Promise<string /* wamid */>
  sendAudio(to: string, ogg: Buffer): Promise<string>
  downloadMedia(mediaId: string): Promise<{ data: Buffer; mime: string }>
}
verifySignature(rawBody: Buffer, header: string | undefined, appSecret: string): boolean
type InboundEvent =
  | { kind: 'message'; waMessageId: string; from: string; atUtc: string
      type: 'text' | 'button' | 'interactive' | 'audio' | 'image' | 'other'
      text?: string; payload?: string; mediaId?: string; caption?: string; forwarded: boolean }
  | { kind: 'status'; waMessageId: string; status: 'sent' | 'delivered' | 'read' | 'failed'; atUtc: string; errorCode?: number }
parseWebhook(body: unknown): InboundEvent[]
```

  Rotas: `GET /webhooks/whatsapp` (verificação com `WA_VERIFY_TOKEN`) e `POST /webhooks/whatsapp` (verifica `X-Hub-Signature-256` sobre o corpo bruto, responde 200 em até 1 segundo e processa em seguida).

- [ ] **Passo 1: Escrever os testes que falham** (com corpos de webhook reais gravados em `test/fixtures/wa/`)

```ts
it('assinatura válida passa; inválida ou ausente recebe 401', ...)
it('lê texto, clique em botão de modelo, clique em botão interativo, áudio, imagem e encaminhada', ...)
it('lê status failed com o código de erro', ...)
it('mesma mensagem recebida duas vezes gera um evento só', ...)   // segunda entrega não chama handleInbound
it('send() de modelo monta components com variáveis, payloads e o sufixo do botão de URL', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar** o cliente com `fetch` na Graph API (`WA_API_VERSION`, `WA_PHONE_NUMBER_ID`, `WA_TOKEN`). O script `scripts/submit-templates.ts` cria ou atualiza no WABA cada modelo do catálogo, em `pt_BR`, com exemplos, e mostra o status. **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Verificar com o número de teste da Meta:** `npx tsx scripts/submit-templates.ts` → todos com status `PENDING` ou `APPROVED`; enviar `lembrete_idoso` ao celular do Tales e ver os botões.
- [ ] **Passo 6: Commit** `feat: integração com o WhatsApp oficial`.

### Tarefa 9: Interpretação das respostas

**Arquivos:**
- Criar: `src/domain/interpret.ts`, `src/adapters/llm.ts` (só a interface e um fake nesta tarefa)
- Teste: `test/domain/interpret.test.ts`

**Interfaces:**
- Consome: `InboundEvent`, formato dos payloads (Tarefa 7).
- Produz:

```ts
parsePayload(p: string): { action: 'TOMEI' | 'ADIAR' | 'CUIDOU' | 'RESOLVIDO' | 'ACEITO' | 'COMPREI'; id: string } | null
type TextIntent = 'taken' | 'snooze' | 'refuse' | 'ran_out' | 'urgent' | 'stop' | 'unknown'
interpretText(text: string): TextIntent
extractActivationCode(text: string): string | null
type Route =
  | { route: 'payload'; action: string; id: string }
  | { route: 'activation'; code: string }
  | { route: 'urgent' } | { route: 'stop' }
  | { route: 'dose_reply'; intent: 'taken' | 'snooze' | 'refuse' | 'ran_out' }
  | { route: 'scam_check' } | { route: 'unclear' }
routeInbound(ev: InboundEvent): Route
interface Llm { interpretReply(text: string): Promise<'taken' | 'refuse' | 'unknown'>; checkScam(input: ScamInput): Promise<ScamVerdict> }
```

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('"tomei", "já tomei", "sim", "tomado" -> taken', ...)
it('"não vou tomar", "não quero" -> refuse; "acabou o remédio" -> ran_out', ...)
it('urgência vem antes de tudo: "tomei mas estou com dor no peito" -> urgent', ...)
it('"falta de ar", "caí", "levei uma queda", "desmaiei" -> urgent', ...)
it('"parar", "não quero mais receber" -> stop', ...)
it('mensagem encaminhada, link ou imagem -> scam_check', ...)
it('"Quero ativar meus lembretes K7Q2PX" -> activation com o código', ...)
it('texto sem sentido -> unclear', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar** com regras fixas, sem IA para urgência; a IA só entra depois, no orquestrador, para `unclear`. **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: interpretação das respostas`.

### Tarefa 10: Ativação, aceite e retenção de dados

**Arquivos:**
- Criar: `src/domain/activation.ts`
- Modificar: `src/app/server.ts`
- Teste: `test/domain/activation.test.ts`, `test/app/activation-routes.test.ts`

**Interfaces:**
- Consome: `Repo`, `COPY.ativacao`.
- Produz:

```ts
newActivationCode(): string // 6 caracteres de 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
type Activation = { id: string; code: string; targetKind: 'elder' | 'caregiver' | 'contact'; targetId: string; phone: string; expiresAtUtc: string; usedAtUtc?: string }
matchActivation(a: Activation | null, fromPhone: string, nowUtc: DateTime): 'ok' | 'wrong_phone' | 'expired' | 'not_found' | 'used'
retentionActions(elder: Elder, family: { cancelledAtUtc?: string }, nowUtc: DateTime): ('nudge_family' | 'delete_elder_data' | 'delete_family_data')[]
```

  Métodos novos no `Repo` (com teste no contrato da Tarefa 3): `saveActivation(a)`, `findActivationByCode(code)`, `saveConsent(c)`.

  Rotas: `GET /ativar/:code` redireciona para `https://wa.me/{WA_BRAND_NUMBER}?text=Quero%20ativar%20meus%20lembretes%20{code}`; `GET /ligar/:token` redireciona para `tel:+55...` (token assinado com validade de 24 horas, sem o telefone na URL).

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('código enviado do número cadastrado ativa', ...)                       // 'ok'
it('código enviado de outro número é recusado e a pessoa recebe a explicação', ...) // 'wrong_phone'; reply com COPY.ativacaoOutroNumero
it('código expira em 7 dias e não vale duas vezes', ...)
it('idoso sem aceite em 48 horas: avisar a família uma vez', ...)
it('sem aceite em 14 dias: apagar os dados do idoso', ...)
it('30 dias após o cancelamento: apagar os dados da família', ...)
it('cuidadora incluída depois só recebe após o idoso confirmar de novo', ...)
it('/ligar com token vencido responde 410 sem revelar o telefone', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** No aceite, gravar em `consents` o texto exato mostrado, a data e quem aceitou. A apresentação ao idoso diz o que o serviço faz, quem vê os dados (familiares e cuidadoras cadastrados), que não substitui o médico nem é serviço de emergência, e traz o botão "Aceito". **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: ativação por link, aceite e retenção de dados`.

### Tarefa 11: Orquestração e estoque

**Arquivos:**
- Criar: `src/domain/stock.ts`, `src/app/executor.ts`, `src/app/tick.ts`, `src/app/inbound.ts`
- Modificar: `src/app/main.ts`
- Teste: `test/domain/stock.test.ts`, `test/app/day-scenario.test.ts`

**Interfaces:**
- Consome: Tarefas 4 a 10.
- Produz:

```ts
applyConfirmedDose(m: Medication): Medication       // stockUnits -= unitsPerDose
daysLeft(m: Medication): number                     // considera horários e dias da semana
needsStockAlert(m: Medication): boolean             // daysLeft <= 7 e sem alerta neste ciclo
restock(m: Medication): Medication                  // stockUnits += boxQty; limpa stockAlertedAt
executeActions(deps: Deps, actions: Action[], nowUtc: DateTime): Promise<void>
runTick(deps: Deps, nowUtc: DateTime): Promise<{ sent: number; escalated: number; skipped: number }>
handleInbound(deps: Deps, ev: InboundEvent, nowUtc: DateTime): Promise<void>
```

  `main.ts` roda `runTick` a cada 60 segundos, sem sobreposição (um tick espera o anterior terminar), e grava o batimento em `heartbeats`. Resposta em texto sem botão vale para a dose aberta mais recente das últimas 3 horas; sem dose aberta, o assistente agradece e não registra nada. Mensagem de familiar ou de cuidadora que não seja botão recebe uma resposta curta com o link da ajuda. Status `failed` de um lembrete fica em `outbound` e segue a regra dos 30 minutos.

  Métodos novos no `Repo`: `saveOutbound(o)`, `updateOutboundStatus(waMessageId, status, errorCode?)`, `listFailedOutboundSince(sinceUtc)`.

- [ ] **Passo 1: Escrever os testes que falham.** Cenário de um dia inteiro com `memoryRepo`, WhatsApp falso e relógio controlado:

```ts
it('08:00 lembrete; 08:05 Tomei; nenhum aviso à família', ...)
it('14:00 lembrete; adia duas vezes; sem resposta; aviso às 15:00 (30 min após o último)', ...)
it('20:00 lembrete; cuidadora no turno confirma; idoso não recebe mais nada', ...)
it('"dor no peito" responde com o 192 e avisa a família na hora', ...)
it('remédio com 7 dias de caixa avisa família e idoso uma vez; Comprei reinicia', ...)
it('"parar" interrompe os lembretes e avisa a família', ...)
it('só o familiar que escolheu receber cada confirmação recebe', ...)
it('resposta solta ambígua usa a IA; se a IA não entender, reenvia os botões', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Verificar com o número de teste:** cadastrar no PocketBase um idoso fictício com o celular do Tales, remédio para daqui a 2 minutos; o lembrete chega, "Tomei" funciona e o aviso chega a um segundo número 30 minutos depois de não responder.
- [ ] **Passo 6: Commit** `feat: agendador e tratamento das mensagens`.

### Tarefa 12: Voz

**Arquivos:**
- Modificar: `src/adapters/voice.ts`, `src/app/executor.ts`, `src/app/inbound.ts`
- Teste: `test/app/voice.test.ts`

**Interfaces:**
- Produz: `interface Tts { synthesize(text: string): Promise<Buffer /* ogg/opus */> }`; `interface Stt { transcribe(audio: Buffer, mime: string): Promise<string> }`; cache em disco por hash do texto, para não pagar duas vezes o mesmo áudio.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('com janela aberta, envia a mensagem com botões e depois o áudio do mesmo texto', ...)
it('mesmo texto não gera áudio duas vezes', ...)
it('áudio "já tomei" do idoso vira Tomei', ...)            // Stt falso devolve 'já tomei'
it('áudio que não dá para entender: pergunta de novo, com os botões', ...)
it('falha do serviço de voz não impede o lembrete em texto', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar** os provedores reais (escolha de quem constrói, por custo e naturalidade em português; voz calma, velocidade 0,9). **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: lembretes em áudio e respostas faladas`.

### Tarefa 13: Verificador de golpes

**Arquivos:**
- Criar: `src/domain/scam.ts`
- Modificar: `src/adapters/llm.ts`, `src/app/inbound.ts`
- Teste: `test/domain/scam.test.ts`

**Interfaces:**
- Produz:

```ts
const SCAM_MONTHLY_LIMIT = 30
type ScamInput = { text?: string; imageBase64?: string; transcript?: string }
type ScamVerdict = { label: 'parece_golpe' | 'pode_ser_golpe' | 'sem_sinal'; reason: string; advice: string }
parseScamVerdict(raw: string): ScamVerdict          // JSON inválido -> 'pode_ser_golpe' com orientação padrão
scamReply(v: ScamVerdict): string
canCheck(checksThisMonth: number): boolean
```

  Métodos novos no `Repo`: `countScamChecks(elderId, monthStartUtc)`, `saveScamCheck(c)`.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('resposta começa com "parece golpe", "pode ser golpe" ou "não achei sinal de golpe"', ...)
it('nenhuma resposta diz que algo é seguro ou que pode confiar', ...)
it('"não achei sinal de golpe" sempre termina com: na dúvida, não pague nem clique, e confirme com a família', ...)
it('a 31ª checagem do mês recebe uma mensagem educada, sem chamar a IA', ...)
it('"parece golpe" avisa a família só se ela escolheu receber', ...)
it('o que vai para a IA não contém o nome nem o telefone do idoso', ...)
it('IA fora do ar: responde "pode ser golpe" com a orientação padrão', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** Imagem vai à IA com visão; áudio passa antes pela transcrição; links são analisados como texto, sem abrir. Resposta em até 1 minuto (com tempo limite de 40 segundos na IA). **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: verificador de golpes`.

### Tarefa 14: Resumo semanal e mudança de receita

**Arquivos:**
- Criar: `src/domain/weekly.ts`
- Modificar: `src/app/tick.ts`
- Teste: `test/domain/weekly.test.ts`

**Interfaces:**
- Produz: `isWeeklySummaryTime(localNow: DateTime): boolean` (domingo, 18:00); `weeklySummary(doses: Dose[], meds: Medication[]): { confirmed: number; total: number; mostMissedTimes: string[]; runningLow: string[] }`; `prescriptionChangeNotice(before: Medication[], after: Medication[], effectiveLocal: DateTime): string | null`.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('conta confirmadas sobre o total, sem contar skipped_outage', ...)
it('horários mais esquecidos: até 2, os com mais avisos à família', ...)
it('perto de acabar: remédios com 14 dias ou menos', ...)
it('sai uma vez por domingo, às 18:00 no fuso do idoso', ...)
it('mudança de receita: aviso curto do que muda e a partir de quando, sem comentar o tratamento', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: resumo semanal e aviso de mudança de receita`.

### Tarefa 15: Cobrança

**Arquivos:**
- Criar: `src/domain/billing.ts`, `src/adapters/asaas.ts`
- Modificar: `src/app/server.ts`, `src/app/tick.ts`
- Teste: `test/domain/billing.test.ts`, `test/app/asaas-webhook.test.ts`

**Interfaces:**
- Produz:

```ts
const PLANS = { basico: 29.9, plus: 39.9 } as const, TRIAL_DAYS = 7, GRACE_DAYS = 7
type SubState = 'trial' | 'active' | 'grace' | 'paused' | 'cancelled'
type BillingEvent = 'paid' | 'failed' | 'cancelled'
mapAsaasEvent(event: string): BillingEvent | null
nextSubState(s: { state: SubState; graceSinceUtc?: string }, ev: BillingEvent | 'tick', nowUtc: DateTime): { state: SubState; graceSinceUtc?: string; actions: Action[] }
interface AsaasClient { createCheckout(a: { familyId: string; elderId: string; plan: 'basico' | 'plus'; customer: { name: string; email: string } }): Promise<{ id: string; url: string }>; cancelSubscription(id: string): Promise<void> }
```

  `POST /api/checkout` (família logada) cria o checkout com `billingTypes: ["CREDIT_CARD"]`, `chargeTypes: ["RECURRENT"]`, ciclo mensal, primeira cobrança em hoje + 7 dias e `externalReference` = id do idoso. `POST /webhooks/asaas` confere o token do cabeçalho `asaas-access-token`. Métodos novos no `Repo`: `getSubscription(elderId)`, `saveSubscription(s)`.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('cobrança confirmada: trial ou grace -> active', ...)
it('cartão recusado: active -> grace e aviso à família', ...)
it('7 dias em grace: pausa os lembretes e manda mensagem educada ao idoso', ...)
it('pagamento depois da pausa reativa os lembretes', ...)
it('cancelamento: despedida ao idoso e exclusão marcada para 30 dias', ...)
it('evento desconhecido é ignorado sem erro', ...)
it('webhook com token errado recebe 401', ...)
it('checkout pede a primeira cobrança para 7 dias depois', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar**, conferindo na documentação do Asaas os nomes exatos dos eventos de pagamento e de assinatura e mapeando-os em `mapAsaasEvent`. **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Verificar no sandbox do Asaas:** assinatura de teste com cartão de teste; o idoso fica `trial`; um evento simulado de falha leva a `grace`.
- [ ] **Passo 6: Commit** `feat: assinatura no cartão com Asaas`.

### Tarefa 16: Área da família

**Arquivos:**
- Criar: `web/` (Vite + React), páginas `Entrar`, `Idoso`, `Remedios`, `Pessoas` (familiares e cuidadoras), `Avisos` (preferências), `Assinatura`, `Ajuda` (dúvidas comuns e e-mail de suporte), e `web/src/validation.ts`
- Teste: `web/test/validation.test.ts`, `web/test/flows.test.tsx`

**Interfaces:**
- Consome: coleções do PocketBase (Tarefa 3), `POST /api/checkout`, `GET /ativar/:code`.
- Produz: `validateMedication(input): Result`, `validatePeople(contacts, caregivers): Result`, `validateShifts(shifts): Result`.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('remédio exige nome, dose como na receita, ao menos um horário e ao menos um dia', ...)
it('no máximo 3 familiares e 2 cuidadoras', ...)
it('turno com início igual ao fim é recusado', ...)
it('a lista só vale depois que a família aprova o resumo', ...)        // approvedAt preenchido
it('cada pessoa cadastrada ganha um link de ativação para encaminhar', ...)
it('forma de tratamento é obrigatória e o padrão é o primeiro nome', ...)
it('cancelar pede uma confirmação e mostra até quando os dados ficam guardados', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** Fluxo: escolher o plano e pagar (checkout do Asaas), cadastrar o idoso (nome, forma de tratamento, pronome, WhatsApp, cidade e UF), os remédios (com foto opcional da receita, só para conferir), as pessoas e as preferências; ver o resumo e aprovar; receber os links de ativação para encaminhar. Letras grandes, um assunto por tela. **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Verificar no celular do Tales** o cadastro completo de um idoso fictício, do pagamento em sandbox até o primeiro lembrete.
- [ ] **Passo 6: Commit** `feat: área da família`.

### Tarefa 17: Plano Plus — consultas e exames

**Arquivos:**
- Criar: `src/domain/appointments.ts`, página `web/src/pages/Consultas.tsx`
- Modificar: `src/app/tick.ts`
- Teste: `test/domain/appointments.test.ts`

**Interfaces:**
- Produz: `type Appointment = { id: string; elderId: string; kind: 'consulta' | 'exame'; atLocal: string; place: string; prep?: string }`; `appointmentReminderTimes(a: Appointment, tz: string): DateTime[]`; métodos novos no `Repo`: `listAppointments(elderId, fromUtc, toUtc)`, `markAppointmentReminderSent(id, atUtc)`.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('véspera às 18:00 e no dia 2 horas antes', ...)
it('consulta às 08:00: lembrete do dia às 07:00, nunca antes', ...)
it('consulta antes das 07:30: só o lembrete da véspera', ...)
it('preparo cadastrado (ex.: jejum) vai no texto, sem comentar o exame', ...)
it('família recebe cópia; plano Básico não tem acesso', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: plano Plus com consultas e exames`.

### Tarefa 18: Saúde do sistema e custo

**Arquivos:**
- Criar: `scripts/report-month.ts`
- Modificar: `src/app/server.ts`
- Teste: `test/app/health.test.ts`

**Interfaces:**
- Produz: `/health` responde 503 quando o último batimento tem mais de 3 minutos; `alert_owner` vira e-mail para o Tales (SMTP do domínio); `npm run report:month` mostra modelos enviados, interativos, áudios, checagens de golpe e custo estimado (R$ 0,035 por modelo de utilidade entregue); `npm run report:week` mostra os números do documento: testes grátis que viraram assinatura, cancelamentos e doses confirmadas. O custo de anúncio por família pagante sai da divisão do gasto da semana, informado à mão, pelas novas assinaturas.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
it('/health 200 com batimento recente; 503 com batimento de 4 minutos atrás', ...)
it('3 envios seguidos com falha geram um alerta ao dono', ...)
it('relatório soma só os modelos entregues no mês', ...)
it('relatório da semana conta testes que viraram assinatura e cancelamentos', ...)
```

- [ ] **Passo 2: Rodar** → FALHA. **Passo 3: Implementar.** Configurar um monitor externo gratuito que chama `/health` a cada 5 minutos e manda e-mail ao Tales. Painel do PocketBase com filtros salvos: envios com falha, idosos sem aceite, cancelamentos. **Passo 4: Rodar** → PASSA.
- [ ] **Passo 5: Commit** `feat: saúde do sistema e relatório de custo`.

### Tarefa 19: Beta com 3 a 5 idosos conhecidos

Sem código novo; é a verificação dos critérios de pronto do documento.

- [ ] **Passo 1:** cadastrar 3 a 5 idosos conhecidos (nunca pacientes do Tales), com aceite real e ao menos 1 cuidadora.
- [ ] **Passo 2:** rodar por 7 dias e conferir todo dia no relatório e no painel:
  - cada lembrete saiu em até 1 minuto do horário;
  - todo aviso à família saiu 30 minutos depois de um lembrete sem resposta;
  - "Tomei" entendido por botão, por escrito e por áudio, com o áudio certo em pelo menos 9 de 10 casos;
  - verificador de golpes respondeu em até 1 minuto;
  - cartão recusado e cancelamento mudaram a assinatura sozinhos (sandbox);
  - alerta ao dono chegou quando o agendador foi parado de propósito.
- [ ] **Passo 3:** nenhum lembrete perdido na semana → liberar os anúncios (com autorização do Tales). Algum perdido → corrigir e repetir a semana.

---

## Vídeos dos anúncios

Três vídeos verticais (1080 × 1920), de 15 a 30 segundos, só com a tela da conversa e, se quiser, a sua voz. Dados fictícios ("Dona Lúcia", remédios comuns) e a frase "demonstração" no canto. Sem seu nome, CRM, rosto ou depoimentos inventados, e sem promessa de resultado de saúde.

- [ ] **V1 — Roteiros (eu escrevo; você aprova, semana de 14/12):**
  1. *A filha que mora longe:* o lembrete chega, ninguém responde, a filha recebe o aviso com o botão "Ligar para ela".
  2. *A cuidadora de plantão:* a cuidadora recebe o lembrete no turno dela e toca "Ela tomou"; a família não é incomodada.
  3. *O golpe do falso filho:* a mãe encaminha a mensagem suspeita e recebe "parece golpe", com o que fazer.
  Cada roteiro tem o gancho nos 2 primeiros segundos, 3 a 5 telas e o fechamento com o nome da marca e "7 dias grátis".
- [ ] **V2 — Gravação (você, semana de 18/1):** com o sistema já funcionando no número de teste e dois celulares (ou um celular e o WhatsApp no computador), gravar a tela de cada roteiro. Gravar a narração no gravador do celular, num lugar silencioso, se quiser usar a sua voz.
- [ ] **V3 — Edição (eu faço; você aprova):** recorte, legendas grandes, narração ou texto na tela, cartela final; entrego os 3 arquivos em mp4. Uso o roteiro de vídeo e o ffmpeg no meu ambiente.
- [ ] **V4 — Anúncios (só com sua autorização):** campanha no Instagram e Facebook para filhos e filhas de cerca de 35 a 60 anos, começando abaixo dos R$ 1.500 do mês. Antes do beta, o destino é a página de espera; depois, o cadastro com 7 dias grátis. Meta de custo: menos de R$ 90 por família pagante.
