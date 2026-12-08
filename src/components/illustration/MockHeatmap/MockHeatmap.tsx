import styles from './MockHeatmap.module.css'

export interface MockHeatmapProps {
  label: string
}

/** Wireframe da home com manchas de clique: onde as pessoas realmente tocam. */
export function MockHeatmap({ label }: MockHeatmapProps) {
  return (
    <div className={styles.card}>
      <span className={styles.label}>{label}</span>
      <div className={styles.page}>
        <span className={styles.bar} data-w="title" />
        <span className={styles.bar} data-w="form" />
        <span className={styles.row}>
          <span />
          <span />
          <span />
        </span>
        <span className={styles.row}>
          <span />
          <span />
          <span />
        </span>
        <span className={styles.spot} data-spot="a" />
        <span className={styles.spot} data-spot="b" />
        <span className={styles.spot} data-spot="c" />
      </div>
    </div>
  )
}
