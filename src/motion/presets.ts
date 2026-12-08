/**
 * Curvas e durações do Motion. Espelham os tokens --primitive-duration-* e
 * --primitive-ease-* de tokens.css: se mudar lá, mude aqui.
 */
export const ease = {
  standard: [0.2, 0, 0, 1],
  enter: [0.16, 1, 0.3, 1],
  exit: [0.7, 0, 0.84, 0],
} as const satisfies Record<string, [number, number, number, number]>

/** Em segundos, como o Motion espera. */
export const duration = {
  hover: 0.12,
  ui: 0.2,
  exit: 0.32,
  enter: 0.56,
  reveal: 0.9,
} as const

export const transition = {
  hover: { duration: duration.hover, ease: ease.standard },
  ui: { duration: duration.ui, ease: ease.standard },
  enter: { duration: duration.enter, ease: ease.enter },
  exit: { duration: duration.exit, ease: ease.exit },
  reveal: { duration: duration.reveal, ease: ease.enter },
} as const

/** Mola suave para o que segue o mouse. */
export const spring = { type: 'spring', stiffness: 300, damping: 30, mass: 0.6 } as const

/** Deslocamentos padrão (px). */
export const offset = {
  reveal: 16,
  locale: 6,
} as const

/** Até onde o elemento precisa entrar na tela para disparar a entrada. */
export const inViewMargin = '0px 0px -10% 0px'
