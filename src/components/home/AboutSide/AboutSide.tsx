import styles from './AboutSide.module.css'

export interface AboutCuriosity {
  label: string
  text: string
}

export interface AboutCuriosities {
  title: string
  items: readonly AboutCuriosity[]
}

export interface AboutSideProps {
  title: string
  paragraphs: readonly string[]
  /** Bloco "Curiosidades" no fim: pergunta frequente, bandas, livros, games. */
  curiosities?: AboutCuriosities
}

/** Um bloco de texto do lado profissional ou pessoal. */
export function AboutSide({ title, paragraphs, curiosities }: AboutSideProps) {
  return (
    <div className={styles.side}>
      <div className={styles.text}>
        <h3 className={styles.title}>{title}</h3>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {curiosities && curiosities.items.length > 0 && (
          <div className={styles.curiosities}>
            <h4 className={styles.curiositiesTitle}>{curiosities.title}</h4>
            <dl className={styles.favorites}>
              {curiosities.items.map((c) => (
                <div key={c.label} className={styles.favorite}>
                  <dt className={styles.favoriteLabel}>{c.label}</dt>
                  <dd className={styles.favoriteItems}>{c.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  )
}
