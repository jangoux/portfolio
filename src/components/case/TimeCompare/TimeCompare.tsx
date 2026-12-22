import type { ReactNode } from 'react'
import styles from './TimeCompare.module.css'

export interface TimeRow {
  /** Pode ter trechos em <strong>. */
  label: ReactNode
  /** Tempo relativo, de 0 a 100 (100 = referência). */
  value: number
  /** Texto à direita da barra, ex.: "−85%". */
  text: string
  highlight?: boolean
}

export interface TimeCompareProps {
  title: string
  rows: readonly TimeRow[]
  footnote?: string
}

/** Barras de tempo relativo: a referência cheia e as versões com o design system, mais curtas. */
export function TimeCompare({ title, rows, footnote }: TimeCompareProps) {
  return (
    <figure className={styles.root} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <dl className={styles.rows}>
        {rows.map((r, i) => (
          <div key={i} className={styles.row}>
            <dt className={styles.label}>{r.label}</dt>
            <dd className={styles.bar}>
              <span className={styles.fill} data-highlight={r.highlight || undefined} style={{ width: `${r.value}%` }} />
              <span className={styles.value} data-highlight={r.highlight || undefined}>{r.text}</span>
            </dd>
          </div>
        ))}
      </dl>
      {footnote && <p className={styles.footnote}>{footnote}</p>}
    </figure>
  )
}
