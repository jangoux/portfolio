import styles from './PainGrid.module.css'

export interface Pain {
  title: string
  /** Número ou citação em destaque. */
  stat?: string
  /** Linha curta abaixo do destaque. */
  statLabel?: string
  text: string
  /** O destaque é uma fala, não um número. */
  quote?: boolean
}

/** Dores lado a lado: quem sofre, um número (ou uma fala) e uma frase. */
export function PainGrid({ items }: { items: readonly Pain[] }) {
  return (
    <ul role="list" className={styles.grid} data-wide>
      {items.map((p) => (
        <li key={p.title} className={styles.item}>
          <h3 className={styles.title}>{p.title}</h3>
          {p.stat && (
            <p className={styles.stat} data-quote={p.quote || undefined} data-long={(!p.quote && p.stat.length > 6) || undefined}>
              {p.quote ? `“${p.stat}”` : p.stat}
            </p>
          )}
          {p.statLabel && <p className={styles.statLabel}>{p.statLabel}</p>}
          <p className={styles.text}>{p.text}</p>
        </li>
      ))}
    </ul>
  )
}
