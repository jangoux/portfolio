import type { ReactNode } from 'react'
import styles from './CaseBody.module.css'

export interface CaseBodyProps {
  children: ReactNode
  /** Idioma real do texto (quando cai no pt-BR por falta de tradução). */
  lang?: string
}

/** Tipografia corrida do case: títulos, parágrafos, listas, tabelas. */
export function CaseBody({ children, lang }: CaseBodyProps) {
  return (
    <div className={styles.body} lang={lang}>
      {children}
    </div>
  )
}
