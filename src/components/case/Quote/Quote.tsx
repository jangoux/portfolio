import type { ReactNode } from 'react'
import styles from './Quote.module.css'

export interface QuoteProps {
  children: ReactNode
  /** Quem disse (papel, nunca nome de servidor). */
  cite?: ReactNode
}

export function Quote({ children, cite }: QuoteProps) {
  return (
    <figure className={styles.quote}>
      <blockquote className={styles.text}>{children}</blockquote>
      {cite && <figcaption className={styles.cite}>{cite}</figcaption>}
    </figure>
  )
}
