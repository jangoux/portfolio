import styles from './MockSitemap.module.css'

export interface MockSitemapBranch {
  name: string
  leaves: readonly string[]
}

export interface MockSitemapProps {
  label: string
  root: string
  branches: readonly MockSitemapBranch[]
}

/** Árvore de arquitetura de informação em três níveis. */
export function MockSitemap({ label, root, branches }: MockSitemapProps) {
  return (
    <div className={styles.card}>
      <span className={styles.label}>{label}</span>
      <span className={styles.root}>{root}</span>
      <div className={styles.branches}>
        {branches.map((b) => (
          <div key={b.name} className={styles.branch}>
            <span className={styles.node}>{b.name}</span>
            {b.leaves.map((l) => (
              <span key={l} className={styles.leaf}>
                {l}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
