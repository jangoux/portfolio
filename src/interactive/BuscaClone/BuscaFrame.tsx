import type { ReactNode } from 'react'
import styles from './BuscaClone.module.css'

/** Moldura: bloco azul-claro com a janela do navegador por cima e uma dica em cima. */
export function BuscaFrame({ hint, children }: { hint?: string; children: ReactNode }) {
  return (
    <figure className={styles.frame} data-wide>
      {hint && <figcaption className={styles.hint}>{hint}</figcaption>}
      <div className={styles.browser}>
        <div className={styles.chrome} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        {children}
      </div>
    </figure>
  )
}
