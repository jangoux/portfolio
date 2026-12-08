import styles from './MockTestCard.module.css'

export interface MockTestCardProps {
  file: string
  /** Linhas do teste; o seletor usa o datatestId que veio do design system. */
  lines: readonly string[]
  status: string
}

/** O teste de QA usando o datatestId gerado: o design system servindo outra área. */
export function MockTestCard({ file, lines, status }: MockTestCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.file}>{file}</span>
      <pre className={styles.code}>
        {lines.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </pre>
      <span className={styles.status}>{status}</span>
    </div>
  )
}
