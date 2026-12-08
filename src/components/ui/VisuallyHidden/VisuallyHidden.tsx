import type { ElementType, MouseEventHandler, ReactNode } from 'react'
import styles from './VisuallyHidden.module.css'

export interface VisuallyHiddenProps {
  children: ReactNode
  as?: ElementType
  /** Aparece quando recebe foco (ex.: link "pular para o conteúdo"). */
  focusable?: boolean
  href?: string
  lang?: string
  onClick?: MouseEventHandler
}

/** Some da tela, continua para o leitor de tela. */
export function VisuallyHidden({ children, as: Tag = 'span', focusable = false, ...rest }: VisuallyHiddenProps) {
  return (
    <Tag className={styles.hidden} data-focusable={focusable || undefined} {...rest}>
      {children}
    </Tag>
  )
}
