export interface CloneAto {
  id: string
  tipo: string
  titulo: string
  numero: string
  /** ISO, AAAA-MM-DD */
  data: string
  situacao: string
  subcategoria: string
  esfera: string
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

export interface TipoMenuEsfera {
  esfera: string
  /** [tipo, subcategorias] */
  tipos: [string, string[]][]
}

export interface DestaqueGrupo {
  titulo: string
  total: number
  itens: string[]
}

export interface BuscaClone {
  ui: Record<string, string> & { abas: string[]; abas3: string[]; situacoes: string[]; esferasFiltro: string[] }
  esferas: CloneEsfera[]
  esferas3: CloneEsfera[]
  tiposMenu: TipoMenuEsfera[]
  destaquesGrupos: DestaqueGrupo[]
  /** [data, ato, esfera, tipo, subcategoria] */
  ultimas: [string, string, string, string, string][]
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
      matchTipo(a, f.tipo) &&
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

/**
 * Tipo de ato do menu do Modelo 3 vem como "Esfera|Tipo|Subcategoria" (partes vazias valem tudo);
 * no Modelo 2 vem só o nome do tipo.
 */
export function matchTipo(a: CloneAto, value: string) {
  if (!value) return true
  if (!value.includes('|')) return a.tipo === value
  const [esfera, tipo, sub] = value.split('|')
  return (!esfera || a.esfera === esfera) && (!tipo || a.tipo === tipo) && (!sub || a.subcategoria === sub)
}

/** Rótulo do valor do menu, como no site: "Estadual > Lei > Lei Ordinária". */
export function tipoLabel(value: string) {
  if (!value.includes('|')) return value
  return value.split('|').filter(Boolean).join(' > ')
}

/** Os filtros aplicados viram etiquetas ("Ementa: nacionalidade") na barra de resultados. */
export function filterChips(f: Filters, ui: Record<string, string>): [string, string][] {
  const [esfera, tipo, sub] = f.tipo.includes('|') ? f.tipo.split('|') : ['', f.tipo, '']
  const chips: [string, string | undefined][] = [
    [ui.chipTipo, sub || tipo],
    [ui.chipEsfera, esfera],
    [ui.numero, f.numero],
    [ui.ano, f.ano],
    [ui.ementa, f.ementa],
    [ui.texto, f.texto],
    [ui.situacao, f.situacao],
    [ui.chipInicio, f.inicio && brDate(f.inicio)],
    [ui.chipFim, f.fim && brDate(f.fim)],
  ]
  return chips.filter((c): c is [string, string] => Boolean(c[1]))
}
