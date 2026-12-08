/**
 * Cases da home, na ordem em que aparecem. Textos (nome, rótulo, frase do número)
 * ficam nos JSONs de idioma em `home.cases.<slug>`.
 */
export interface CaseHighlight {
  value: number
  /** `percent`: -0.3 vira −30%. `integer`: 48. */
  format: 'percent' | 'integer'
  /** Antes do número, ex.: `>` para "mais de 80%". */
  prefix?: string
}

export interface CaseSummary {
  slug: 'busca-legislacao' | 'antichaos'
  startYear: number
  /** `null` = em andamento ("2024 — hoje"). */
  endYear: number | null
  highlight: CaseHighlight
  variant: 'dark' | 'accent'
}

export const cases: readonly CaseSummary[] = [
  {
    slug: 'busca-legislacao',
    startYear: 2024,
    endYear: null,
    highlight: { value: -0.3, format: 'percent' },
    variant: 'dark',
  },
  {
    slug: 'antichaos',
    startYear: 2023,
    endYear: null,
    highlight: { value: 0.8, format: 'percent', prefix: '>' },
    variant: 'accent',
  },
]

/** Número de destaque no formato do idioma, com sinal de menos tipográfico. */
export function formatHighlight({ value, format, prefix = '' }: CaseHighlight, locale: string): string {
  const formatted = new Intl.NumberFormat(locale, {
    style: format === 'percent' ? 'percent' : 'decimal',
    maximumFractionDigits: 0,
  }).format(value)
  return prefix + formatted.replace('-', '−')
}
