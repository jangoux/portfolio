import styles from './Stat.module.css'

export interface StatProps {
  value: string
  label: string
}

/** Número de destaque. No case vai para a margem direita, ao lado do parágrafo seguinte. */
export function Stat({ value, label }: StatProps) {
  return (
    <aside className={styles.stat} data-stat>
      <span className={styles.value}>{value}</span>
      <span className={styles.label}>{label}</span>
    </aside>
  )
}
