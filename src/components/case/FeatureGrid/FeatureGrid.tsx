import type { ReactNode } from 'react'
import styles from './FeatureGrid.module.css'

export interface FeatureItem {
  title: string
  subtitle: string
  /** A ilustração, desenhada sobre o fundo quadriculado. */
  visual: ReactNode
}

/** Funcionalidades lado a lado: ilustração num quadro quadriculado, título e uma linha. */
export function FeatureGrid({ items }: { items: readonly FeatureItem[] }) {
  return (
    <ul role="list" className={styles.grid} data-wide>
      {items.map((it) => (
        <li key={it.title} className={styles.item}>
          <div className={styles.stage}>
            <span className={styles.pixels} aria-hidden="true" />
            {it.visual}
          </div>
          <p className={styles.title}>{it.title}</p>
          <p className={styles.subtitle}>{it.subtitle}</p>
        </li>
      ))}
    </ul>
  )
}
