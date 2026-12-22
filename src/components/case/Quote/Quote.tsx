import type { ReactNode } from 'react'
import styles from './Quote.module.css'

export interface QuoteProps {
  children: ReactNode
  /** Quem disse (papel, nunca nome de servidor). */
  cite?: ReactNode
  /** Na margem direita, ao lado do parágrafo seguinte, com mais destaque. */
  aside?: boolean
}

export function Quote({ children, cite, aside = false }: QuoteProps) {
  return (
    <figure className={styles.quote} data-stat={aside ? 'wide' : undefined} data-variant={aside ? 'aside' : undefined}>
      <blockquote className={styles.text}>{children}</blockquote>
      {cite && <figcaption className={styles.cite}>{cite}</figcaption>}
    </figure>
  )
}
