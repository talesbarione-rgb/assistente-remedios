// Lista de espera da página de pré-lançamento.
// Tarefa 3 move isto para dentro do Repo; até lá, uma interface pequena e própria.

export type WaitlistEntry = {
  name: string
  email: string // já em minúsculas
  whatsapp: string // só dígitos, ou vazio
  consent: true
  source: string // utm_source, ou vazio
}

export interface Waitlist {
  add(entry: WaitlistEntry): Promise<'created' | 'exists'>
  all(): Promise<WaitlistEntry[]>
}

export function memoryWaitlist(): Waitlist {
  const byEmail = new Map<string, WaitlistEntry>()
  return {
    async add(entry) {
      if (byEmail.has(entry.email)) return 'exists'
      byEmail.set(entry.email, { ...entry })
      return 'created'
    },
    async all() {
      return [...byEmail.values()]
    },
  }
}

type PbOptions = {
  url: string
  email: string
  password: string
  fetchFn?: typeof fetch
  now?: () => number
}

// O token de superusuário do PocketBase dura 24 horas; renovamos bem antes.
const TOKEN_MAX_AGE_MS = 12 * 3600_000
const TIMEOUT_MS = 5000

// Grava como superusuário do serviço: a coleção não aceita escrita pública,
// para ninguém pular a validação e o consentimento chamando o PocketBase direto.
export function pbWaitlist({ url, email, password, fetchFn = fetch, now = Date.now }: PbOptions): Waitlist {
  const base = url.replace(/\/$/, '')
  let token: string | undefined
  let tokenAt = 0

  async function auth(): Promise<string> {
    const res = await fetchFn(`${base}/api/collections/_superusers/auth-with-password`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ identity: email, password }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!res.ok) throw new Error(`PocketBase: login do serviço falhou (${res.status})`)
    const body = (await res.json()) as { token: string }
    tokenAt = now()
    return body.token
  }

  async function createRecord(entry: WaitlistEntry, retry = true): Promise<'created' | 'exists'> {
    if (!token || now() - tokenAt > TOKEN_MAX_AGE_MS) token = await auth()
    const res = await fetchFn(`${base}/api/collections/waitlist/records`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: token },
      body: JSON.stringify(entry),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (res.ok) return 'created'
    // Token inválido ou vencido: o PocketBase trata como visitante e responde 403 (às vezes 401).
    if ((res.status === 401 || res.status === 403) && retry) {
      token = undefined
      return createRecord(entry, false)
    }
    if (res.status === 400) {
      const body = (await res.json().catch(() => ({}))) as { data?: { email?: { code?: string } } }
      if (body.data?.email?.code === 'validation_not_unique') return 'exists'
    }
    throw new Error(`PocketBase: falha ao gravar inscrição (${res.status})`)
  }

  return {
    add: (entry) => createRecord(entry),
    async all() {
      throw new Error('pbWaitlist.all: consulte pelo painel do PocketBase')
    },
  }
}
