import styles from './MockComplianceCard.module.css'

export interface MockComplianceCardProps {
  label: string
  button: string
  checks: readonly string[]
  status: string
}

/** O componente gerado pela IA e a nota de conformidade com o design system. */
export function MockComplianceCard({ label, button, checks, status }: MockComplianceCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.preview}>
        <span className={styles.label}>{label}</span>
        <span className={styles.button}>{button}</span>
      </div>
      <ul className={styles.checks}>
        {checks.map((c) => (
          <li key={c}>
            <span className={styles.tick} />
            {c}
          </li>
        ))}
      </ul>
      <span className={styles.status}>{status}</span>
    </div>
  )
}
