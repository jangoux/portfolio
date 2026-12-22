import type { ReactNode } from 'react'
import type { MDXContent } from 'mdx/types'
import { DEFAULT_LOCALE, type Locale } from '../i18n/locales'

/** Bloco de metadados no topo de cada `case.<idioma>.mdx` (mesmo formato do case.md dos pacotes). */
export interface CaseMetric {
  valor: string
  rotulo: string
}

export interface CaseFrontmatter {
  id: string
  titulo: string
  subtitulo?: string
  resumo?: string
  cliente?: string
  papel?: string
  time_atual?: string
  time_lancamento?: string
  periodo?: string
  ferramentas?: string[]
  metricas_destaque?: CaseMetric[]
}

export interface CaseModule {
  default: MDXContent
  frontmatter: CaseFrontmatter
  /** Vitrine do topo do case, quando o MDX exportar uma: `export const hero = <... />`. */
  hero?: ReactNode
}

const modules = import.meta.glob<CaseModule>('./cases/*/case.*.mdx')
const cache = new Map<string, Promise<CaseModule>>()

const pathFor = (slug: string, locale: Locale) => `./cases/${slug}/case.${locale}.mdx`

export interface CaseSource {
  /** Promessa estável (mesma referência a cada render) para usar com `use()`. */
  module: Promise<CaseModule>
  /** Idioma do texto que vai aparecer. */
  locale: Locale
  /** `true` quando caiu no pt-BR por falta de tradução. */
  isFallback: boolean
}

/** Procura o MDX no idioma pedido; se não houver, usa o pt-BR. `null` = case não existe. */
export function findCase(slug: string, locale: Locale): CaseSource | null {
  for (const candidate of [locale, DEFAULT_LOCALE]) {
    const path = pathFor(slug, candidate)
    const load = modules[path]
    if (!load) continue
    if (!cache.has(path)) cache.set(path, load())
    return { module: cache.get(path)!, locale: candidate, isFallback: candidate !== locale }
  }
  return null
}
