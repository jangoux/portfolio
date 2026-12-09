export interface CloneAto {
  id: string
  tipo: string
  titulo: string
  numero: string
  /** ISO, AAAA-MM-DD */
  data: string
  situacao: string
  subcategoria: string
  ementa: string
}

export interface CloneEsfera {
  nome: string
  cor: 'gold' | 'teal' | 'blue'
  /** [rótulo, ícone] */
  itens: [string, IconName][]
}

export type IconName =
  | 'constituicao'
  | 'lei'
  | 'resolucao'
  | 'portaria'
  | 'decreto'
  | 'instrucao'
  | 'edital'
  | 'consulta'
  | 'regulamento'

export interface BuscaClone {
  ui: Record<string, string> & { abas: string[]; situacoes: string[] }
  esferas: CloneEsfera[]
  outrosSites: string[]
  destaques: string[]
  atos: CloneAto[]
}

export interface Filters {
  tipo: string
  subcategoria: string
  numero: string
  ano: string
  ementa: string
  texto: string
  situacao: string
  inicio: string
  fim: string
}

export const emptyFilters: Filters = { tipo: '', subcategoria: '', numero: '', ano: '', ementa: '', texto: '', situacao: '', inicio: '', fim: '' }

export const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export function applyFilters(atos: CloneAto[], f: Filters) {
  return atos.filter(
    (a) =>
      (!f.tipo || a.tipo === f.tipo) &&
      (!f.subcategoria || a.subcategoria === f.subcategoria) &&
      (!f.numero || norm(a.numero).replace(/\./g, '').includes(norm(f.numero).replace(/\./g, ''))) &&
      (!f.ano || a.data.startsWith(f.ano.trim()) || a.titulo.includes(f.ano.trim())) &&
      (!f.ementa || norm(a.ementa).includes(norm(f.ementa))) &&
      (!f.texto || norm(`${a.titulo} ${a.ementa}`).includes(norm(f.texto))) &&
      (!f.situacao || f.situacao === 'Todas' || a.situacao === f.situacao) &&
      (!f.inicio || a.data >= f.inicio) &&
      (!f.fim || a.data <= f.fim),
  )
}

export const brDate = (iso: string) => iso.split('-').reverse().join('/')
