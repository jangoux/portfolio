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
}
