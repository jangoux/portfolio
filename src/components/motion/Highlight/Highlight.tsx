import type { ReactNode } from 'react'
import styles from './Highlight.module.css'

export interface HighlightProps {
  children: ReactNode
  /** Marca acesa. A marca é decorativa: o texto é o mesmo com ou sem ela. */
  on: boolean
}

/** Marca-texto pêssego que corre da esquerda para a direita. */
export function Highlight({ children, on }: HighlightProps) {
  return (
    <span className={styles.mark} data-highlight="" data-on={on || undefined}>
      {children}
    </span>
  )
}
