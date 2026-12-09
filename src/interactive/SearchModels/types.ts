export interface MockAto {
  id: string
  tipo: string
  numero: string
  ano: string
  categoria: string
  ementa: string
}

export interface MockModelo {
  id: string
  nome: string
  data: string
  titulo: string
  problema: string
  fizemos: string
  impacto: string
  nota?: string
}

export interface BuscaMock {
  atos: MockAto[]
  ui: Record<string, string>
  destaques: string[]
  modelos: MockModelo[]
}

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Ato bate com o texto livre se o texto aparece em tipo, número, ano, categoria ou ementa. */
export function matches(a: MockAto, q: string) {
  const t = norm(q.trim())
  if (!t) return true
  return norm(`${a.tipo} ${a.numero} ${a.ano} ${a.categoria} ${a.ementa}`).includes(t)
}

export function includesNorm(text: string, q: string) {
  return !q.trim() || norm(text).includes(norm(q.trim()))
}
