import type { MDXContent } from 'mdx/types'
import { DEFAULT_LOCALE, type Locale } from '../i18n/locales'

/** Bloco de metadados no topo de cada `case.<idioma>.mdx`. */
export interface CaseFrontmatter {
  title: string
  summary?: string
  client?: string
  role?: string
  team?: string
  period?: string
}

export interface CaseModule {
  default: MDXContent
  frontmatter: CaseFrontmatter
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
