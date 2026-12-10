import { useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../ui/Button'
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

/** Card de uma decisão com um botão que abre a explicação completa numa modal. */
export function DecisionNote({ title, summary, action, children }: DecisionNoteProps) {
  const { t } = useTranslation()
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <aside className={styles.card}>
      <p className={styles.title}>{title}</p>
      <div className={styles.summary}>{summary}</div>
      <button type="button" className={styles.more} onClick={() => dialog.current?.showModal()}>
        {action} <span aria-hidden="true">→</span>
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={title}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className={styles.sheet}>
          <p className={styles.dialogTitle}>{title}</p>
          <div className={styles.body}>{children}</div>
          <div className={styles.foot}>
            <Button variant="primary" onClick={() => dialog.current?.close()}>
              {t('case.decisionNote.close')}
            </Button>
          </div>
        </div>
      </dialog>
    </aside>
  )
}
