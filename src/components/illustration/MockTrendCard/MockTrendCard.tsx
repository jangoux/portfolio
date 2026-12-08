import styles from './MockTrendCard.module.css'

export interface MockTrendCardProps {
  title: string
  /** Valores na ordem do tempo; a linha é normalizada para caber no card. */
  values: readonly number[]
  labels: readonly string[]
  /** Variação já formatada, ex.: "−30%". */
  delta: string
}

const W = 100
const H = 40

/** Card de análise: uma série caindo mês a mês, como nos relatórios de uso. */
export function MockTrendCard({ title, values, labels, delta }: MockTrendCardProps) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * W
      const y = 4 + ((max - v) / (max - min || 1)) * (H - 8)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={styles.delta}>{delta}</span>
      </div>
      <svg className={styles.chart} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <polyline points={points} />
      </svg>
      <div className={styles.labels}>
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  )
}
