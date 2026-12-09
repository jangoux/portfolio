import styles from './AboutSide.module.css'

export interface AboutSideProps {
  title: string
  paragraphs: readonly string[]
}

/** Um bloco de texto do lado profissional ou pessoal. */
export function AboutSide({ title, paragraphs }: AboutSideProps) {
  return (
    <div className={styles.side}>
      <div className={styles.text}>
        <h3 className={styles.title}>{title}</h3>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  )
}
