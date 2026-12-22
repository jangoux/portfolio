import type { DemoStep } from './useSearchDemo'

/** Roteiro de cada época: o que a "pessoa" da demonstração faz. */
export const ROTEIROS: Record<string, DemoStep[]> = {
  mvp: [
    { kind: 'point', target: '[data-kind="select"]' },
    { kind: 'type', target: '[data-kind="input"]', text: 'Decreto nº 4.676 – RICMS, Regulamento do ICMS' },
    { kind: 'click', target: '[data-kind="botao"]' },
  ],
  '2': [
    { kind: 'type', target: 'input[placeholder="Nº"]', text: '11.797' },
    { kind: 'type', target: 'input[placeholder="Ano"]', text: '2026' },
    { kind: 'click', target: 'button[type="submit"]' },
  ],
  '3': [
    { kind: 'click', target: 'button[aria-haspopup]' },
    { kind: 'click', target: 'button[aria-pressed]', label: 'Estadual' },
    { kind: 'wait', ms: 500 },
    { kind: 'click', target: 'button[aria-label="Lei"]' },
    { kind: 'wait', ms: 600 },
    { kind: 'click', target: 'button[data-sub]', label: 'Lei Ordinária' },
    { kind: 'click', target: 'button[type="submit"]' },
  ],
  /** Ctrl+F do site: procura "Poder Executivo" e pula de ocorrência em ocorrência, de página em página,
   *  até a ementa recolhida que se abre sozinha. */
  ctrlf: [
    { kind: 'type', target: 'input[data-find]', text: 'Poder Executivo' },
    { kind: 'wait', ms: 900 },
    { kind: 'click', target: 'button[data-find-next]' },
    { kind: 'wait', ms: 450 },
    { kind: 'click', target: 'button[data-find-next]' },
    { kind: 'wait', ms: 450 },
    { kind: 'click', target: 'button[data-find-next]' },
    { kind: 'wait', ms: 450 },
    { kind: 'click', target: 'button[data-find-next]' },
    { kind: 'wait', ms: 450 },
    { kind: 'click', target: 'button[data-find-next]' },
    { kind: 'wait', ms: 450 },
    { kind: 'click', target: 'button[data-find-next]' },
    { kind: 'wait', ms: 450 },
    { kind: 'click', target: 'button[data-find-next]' },
    { kind: 'wait', ms: 450 },
  ],
  /** Topo do case: o roteiro do modelo 3 e, depois, o Ctrl+F do site e a abertura do ato. */
  hero: [] as DemoStep[],
}

/** No ato aberto: marca como favorito e volta para a home, onde ele aparece em "Meus Favoritos". */
const FAVORITAR: DemoStep[] = [
  { kind: 'wait', ms: 1200 },
  { kind: 'click', target: 'button[data-ato-save]' },
  { kind: 'wait', ms: 900 },
  { kind: 'click', target: 'button[data-home]' },
  { kind: 'wait', ms: 600 },
  { kind: 'point', target: '[data-fav]' },
]

ROTEIROS.hero = [
  ...ROTEIROS['3'].slice(0, -1),
  // mais filtros: viram 5 etiquetas (3 + "+2") nos resultados
  { kind: 'fill', target: 'form select', value: 'Em vigor' },
  { kind: 'fill', target: 'input[aria-label="Período - Início"]', value: '2020-01-01' },
  { kind: 'fill', target: 'input[aria-label="Período - Fim"]', value: '2026-12-31' },
  { kind: 'click', target: 'button[type="submit"]' },
  { kind: 'wait', ms: 1400 },
  { kind: 'click', target: 'button[data-more-chips]' },
  { kind: 'wait', ms: 1600 },
  { kind: 'click', target: 'button[data-more-chips]' },
  // Ctrl+F do site: procura nos 50 resultados, pula de página e abre a ementa recolhida
  { kind: 'key', target: '[data-results]', key: 'f', ctrl: true },
  { kind: 'type', target: 'input[data-find]', text: 'diretrizes' },
  { kind: 'wait', ms: 700 },
  { kind: 'click', target: 'button[data-find-next]' },
  { kind: 'wait', ms: 500 },
  { kind: 'click', target: 'button[data-find-next]' },
  { kind: 'wait', ms: 500 },
  { kind: 'click', target: 'button[data-find-next]' },
  { kind: 'wait', ms: 500 },
  { kind: 'click', target: 'button[data-find-next]' },
  { kind: 'wait', ms: 1200 },
  // e abre o ato da ocorrência
  { kind: 'click', target: 'li:has(mark[data-current]) button[data-ato-title]' },
  ...FAVORITAR,
]

/** Segunda busca do topo: por ementa, com o Ctrl+F achando o termo numa ementa recolhida. */
ROTEIROS.heroIcms = [
  { kind: 'type', target: 'input[placeholder="Ementa"]', text: 'ICMS' },
  { kind: 'fill', target: 'form select', value: 'Todas' },
  { kind: 'fill', target: 'input[aria-label="Período - Início"]', value: '2020-01-01' },
  { kind: 'fill', target: 'input[aria-label="Período - Fim"]', value: '2026-12-31' },
  { kind: 'click', target: 'button[type="submit"]' },
  { kind: 'wait', ms: 1400 },
  { kind: 'click', target: 'button[data-more-chips]' },
  { kind: 'wait', ms: 1600 },
  { kind: 'click', target: 'button[data-more-chips]' },
  { kind: 'key', target: '[data-results]', key: 'f', ctrl: true },
  { kind: 'type', target: 'input[data-find]', text: 'diretrizes' },
  { kind: 'wait', ms: 1600 },
  { kind: 'click', target: 'li:has(mark[data-current]) button[data-ato-title]' },
  ...FAVORITAR,
]

/** O topo do case reveza estas buscas, sem parar. */
export const HERO_LOOP = [ROTEIROS.hero, ROTEIROS.heroIcms]

/** Categorias como diretório: a categoria abre um balão com as subcategorias, como no site antigo. */
ROTEIROS.diretorio = [
  { kind: 'click', target: 'button[role="tab"]', label: 'Categorias' },
  { kind: 'wait', ms: 600 },
  { kind: 'click', target: '[data-esfera="ESTADUAL"] button[data-cat]', label: 'Lei' },
  { kind: 'wait', ms: 1400 },
  { kind: 'click', target: '[data-esfera="ESTADUAL"] button[data-cat]', label: 'Portaria' },
  { kind: 'wait', ms: 1400 },
  { kind: 'click', target: '[data-esfera="FEDERAL"] button[data-cat]', label: 'Resolução' },
]
