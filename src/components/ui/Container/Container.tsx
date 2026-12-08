import type { ElementType, ReactNode } from 'react'
import styles from './Container.module.css'

export interface ContainerProps {
  children: ReactNode
  as?: ElementType
  /** `default`: largura máxima do layout. `narrow`: coluna de leitura. `full`: só as margens laterais. */
  width?: 'default' | 'narrow' | 'full'
}

export function Container({ children, as: Tag = 'div', width = 'default' }: ContainerProps) {
  return (
    <Tag className={styles.container} data-width={width}>
      {children}
    </Tag>
  )
}
