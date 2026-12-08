/**
 * Cases da home, na ordem em que aparecem. Textos (nome, rótulo, frase do problema)
 * ficam nos JSONs de idioma em `home.cases.<slug>`.
 */
export interface CaseSummary {
  slug: 'busca-legislacao' | 'antichaos'
  startYear: number
  /** `null` = em andamento ("2024 — hoje"). */
  endYear: number | null
}

export const cases: readonly CaseSummary[] = [
  {
    slug: 'busca-legislacao',
    startYear: 2024,
    endYear: null,
  },
  {
    slug: 'antichaos',
    startYear: 2023,
    endYear: null,
  },
]
