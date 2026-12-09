import { Label } from '../../ui/Label'
import styles from './CaseHero.module.css'

export interface CaseMetaItem {
  label: string
  value: string
}

export interface CaseHeroMetric {
  value: string
  label: string
}

export interface CaseHeroProps {
  title: string
  summary?: string
  /** Logo abaixo do título e do resumo: o primeiro número ganha o maior destaque. */
  metrics?: readonly CaseHeroMetric[]
  /** Rótulo acessível da lista de métricas. */
  metricsLabel?: string
  /** Coluna à direita: cliente, papel, time, período. */
  meta: readonly CaseMetaItem[]
}

/** Abertura do case: título e um parágrafo, com os metadados ao lado. */
export function CaseHero({ title, summary, metrics = [], metricsLabel, meta }: CaseHeroProps) {
  return (
    <header className={styles.hero}>
      <div className={styles.intro}>
        <h1 className={styles.title}>{title}</h1>
        {summary && <p className={styles.summary}>{summary}</p>}
      </div>
      {meta.length > 0 && (
        <dl className={styles.meta}>
          {meta.map((m) => (
            <div key={m.label} className={styles.item}>
              <dt>
                <Label tone="muted">{m.label}</Label>
              </dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {metrics.length > 0 && (
        <ul role="list" className={styles.metrics} aria-label={metricsLabel}>
          {metrics.map((m) => (
            <li key={m.label} className={styles.metric}>
              <span className={styles.metricValue}>{m.value}</span>
              <span className={styles.metricLabel}>{m.label}</span>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
