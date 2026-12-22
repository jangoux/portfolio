import type { ReactNode } from 'react'
import styles from './FeaturePair.module.css'

export interface FeaturePairItem {
  title: string
  subtitle: string
  visual: ReactNode
  /** Link ou botão opcional embaixo da descrição. */
  action?: ReactNode
}

/** Duas funcionalidades lado a lado: a tela num quadro com o fundo do case e, embaixo, título e uma linha. */
export function FeaturePair({ items }: { items: readonly FeaturePairItem[] }) {
  return (
    <ul role="list" className={styles.grid} data-wide>
      {items.map((it) => (
        <li key={it.title} className={styles.item}>
          <div className={styles.stage}>{it.visual}</div>
          <h4 className={styles.title}>{it.title}</h4>
          <p className={styles.subtitle}>{it.subtitle}</p>
          <div className={styles.action}>{it.action}</div>
        </li>
      ))}
    </ul>
  )
}
