import styles from './PainGrid.module.css'

export interface Pain {
  title: string
  /** Número ou citação em destaque. */
  stat?: string
  /** Linha curta abaixo do destaque. */
  statLabel?: string
  text: string
  /** Vários números lado a lado, cada um com a sua legenda (no lugar de stat). */
  stats?: readonly { value: string; label: string }[]
  /** O destaque é uma fala, não um número. */
  quote?: boolean
}

/** Dores em linhas: à esquerda quem sofre e o destaque, à direita o texto. quem sofre, um número (ou uma fala) e uma frase. */
export function PainGrid({ items }: { items: readonly Pain[] }) {
  return (
    <ul role="list" className={styles.grid} data-wide>
      {items.map((p) => (
        <li key={p.title} className={styles.item}>
          <div className={styles.head}>
          <h3 className={styles.title}>{p.title}</h3>
          {p.stat && (
            <p className={styles.stat} data-quote={p.quote || undefined} data-long={(!p.quote && p.stat.length > 6) || undefined}>
              {p.stat}
            </p>
          )}
          {p.stats && (
            <dl className={styles.pair}>
              {p.stats.map((st) => (
                <div key={st.label}>
                  <dt className={styles.stat}>{st.value}</dt>
                  <dd className={styles.statLabel}>{st.label}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className={styles.statLabel}>{p.statLabel}</p>
          </div>
          <p className={styles.text}>{p.text}</p>
        </li>
      ))}
    </ul>
  )
}
