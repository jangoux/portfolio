import styles from './MockFindPanel.module.css'

export interface MockFindResult {
  title: string
  before: string
  hit: string
  after: string
}

export interface MockFindPanelProps {
  query: string
  count: string
  scopeLabel: string
  scopes: readonly string[]
  results: readonly MockFindResult[]
}

/** O Ctrl+F do próprio site: caixa de busca e resultados com a ocorrência destacada. */
export function MockFindPanel({ query, count, scopeLabel, scopes, results }: MockFindPanelProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.find}>
        <div className={styles.input}>
          <span>{query}</span>
          <span className={styles.count}>{count}</span>
        </div>
        <div className={styles.scopes}>
          <span>{scopeLabel}</span>
          {scopes.map((s) => (
            <span key={s} className={styles.scope}>
              <span className={styles.check} />
              {s}
            </span>
          ))}
        </div>
      </div>
      {results.map((r, i) => (
        <div key={r.title} className={styles.result} data-current={i === 0 || undefined}>
          <span className={styles.resultTitle}>{r.title}</span>
          <span className={styles.ementa}>
            {r.before}
            <mark className={styles.hit}>{r.hit}</mark>
            {r.after}
          </span>
        </div>
      ))}
    </div>
  )
}
