import styles from './AboutSide.module.css'

export interface AboutFavorite {
  label: string
  items: readonly string[]
}

export interface AboutSideProps {
  title: string
  paragraphs: readonly string[]
  /** Listas curtas no fim do bloco: bandas, livros, games. */
  favorites?: readonly AboutFavorite[]
}

/** Um bloco de texto do lado profissional ou pessoal. */
export function AboutSide({ title, paragraphs, favorites }: AboutSideProps) {
  return (
    <div className={styles.side}>
      <div className={styles.text}>
        <h3 className={styles.title}>{title}</h3>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {favorites && favorites.length > 0 && (
          <dl className={styles.favorites}>
            {favorites.map((f) => (
              <div key={f.label} className={styles.favorite}>
                <dt className={styles.favoriteLabel}>{f.label}</dt>
                <dd className={styles.favoriteItems}>{f.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  )
}
