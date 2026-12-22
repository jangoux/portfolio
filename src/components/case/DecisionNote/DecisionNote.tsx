import type { ReactNode } from 'react'
import { ModalLink } from '../ModalLink'
import styles from './DecisionNote.module.css'

export interface DecisionNoteProps {
  title: string
  /** Uma ou duas linhas no card, antes do botão. */
  summary: ReactNode
  /** Texto do botão que abre a explicação. */
  action: string
  /** A explicação inteira, dentro da modal. */
  children: ReactNode
}

/** Card de uma decisão com um link que abre a explicação completa numa modal. */
export function DecisionNote({ title, summary, action, children }: DecisionNoteProps) {
  return (
    <aside className={styles.card} data-wide>
      <p className={styles.title}>{title}</p>
      <div className={styles.summary}>{summary}</div>
      <div className={styles.action}>
        <ModalLink action={action} title={title}>
          {children}
        </ModalLink>
      </div>
    </aside>
  )
}
