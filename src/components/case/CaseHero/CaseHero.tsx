import type { ReactNode } from 'react'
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
  /** Números do case, compactos, no bloco de ficha técnica. */
  metrics?: readonly CaseHeroMetric[]
  /** Rótulo acessível da lista de métricas. */
  metricsLabel?: string
  /** Ficha técnica: cliente, papel, time, período, ferramentas. */
  meta: readonly CaseMetaItem[]
  /** Vitrine embaixo: o produto funcionando, de ponta a ponta da janela. */
  stage?: ReactNode
}

/**
 * Abertura do case: título, resumo e os números compactos à esquerda, a ficha técnica à
 * direita e, se houver, a vitrine do produto numa faixa de ponta a ponta da janela.
 */
export function CaseHero({ title, summary, metrics = [], metricsLabel, meta, stage }: CaseHeroProps) {
  return (
    <header className={styles.hero}>
      <div className={styles.top}>
        <div className={styles.intro}>
          <h1 className={styles.title}>{title}</h1>
          {summary && (
            <p className={styles.summary}>
              {summary.split(/([−-]?\d[\d.,]*\s?%)/).map((part, i) =>
                i % 2 ? <strong key={i} className={styles.summaryMetric}>{part}</strong> : part,
              )}
            </p>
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
      </div>

      {stage && (
        <div className={styles.band}>
          <div className={styles.stage}>{stage}</div>
        </div>
      )}
    </header>
  )
}
