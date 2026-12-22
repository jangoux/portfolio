import styles from './TestIdPaths.module.css'

export interface TestIdPath {
  title: string
  text: string
  /** O caminho principal (a regra) fica em destaque. */
  main?: boolean
}

export interface TestIdPathsProps {
  title: string
  /** Quem ajuda a escrever o id (entram no caminho principal). */
  helpers: readonly TestIdPath[]
  main: TestIdPath
  fallback: TestIdPath
  /** Onde tudo termina, ex.: data-testid no elemento. */
  result: string
}

/** Fluxo dos IDs de teste: ajudantes → id escrito (regra) → atributo; o automático só como rede de segurança. */
export function TestIdPaths({ title, helpers, main, fallback, result }: TestIdPathsProps) {
  return (
    <figure className={styles.root} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <div className={styles.flow}>
        <ul className={styles.helpers}>
          {helpers.map((h) => (
            <li key={h.title} className={styles.box}>
              <strong>{h.title}</strong>
              <span>{h.text}</span>
            </li>
          ))}
        </ul>
        <span className={styles.arrow} aria-hidden="true">→</span>
        <div className={`${styles.box} ${styles.main}`}>
          <strong>{main.title}</strong>
          <span>{main.text}</span>
        </div>
        <span className={styles.arrow} aria-hidden="true">→</span>
        <div className={styles.result}>
          <code>{result}</code>
        </div>
        <div className={`${styles.box} ${styles.fallback}`}>
          <strong>{fallback.title}</strong>
          <span>{fallback.text}</span>
        </div>
        <span className={`${styles.arrow} ${styles.up}`} aria-hidden="true">↗</span>
      </div>
    </figure>
  )
}
