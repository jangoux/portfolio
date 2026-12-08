import type { ElementType, ReactNode } from 'react'
import styles from './Label.module.css'

export interface LabelProps {
  children: ReactNode
  /** Elemento HTML. Padrão `span`; use `h2` quando o rótulo for o título da seção. */
  as?: ElementType
  tone?: 'default' | 'muted' | 'inverse' | 'accent'
  id?: string
}

/** Rótulo em caixa alta: Archivo 600, 12px, tracking 0.14em. */
export function Label({ children, as: Tag = 'span', tone = 'default', id }: LabelProps) {
  return (
    <Tag id={id} className={styles.label} data-tone={tone}>
      {children}
    </Tag>
  )
}
