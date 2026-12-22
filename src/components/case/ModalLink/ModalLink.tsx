import { useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../ui/Button'
import styles from './ModalLink.module.css'

export interface ModalLinkProps {
  /** Texto do link que abre a modal. */
  action: string
  /** Título da modal. */
  title: string
  /** Conteúdo da modal (pode ficar vazio por enquanto). */
  children?: ReactNode
}

/** Um link do texto que abre uma modal com título, conteúdo e botão de fechar. */
export function ModalLink({ action, title, children }: ModalLinkProps) {
  const { t } = useTranslation()
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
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
          {children && <div className={styles.body}>{children}</div>}
          <div className={styles.foot}>
            <Button variant="primary" onClick={() => dialog.current?.close()}>
              {t('case.decisionNote.close')}
            </Button>
          </div>
        </div>
      </dialog>
    </>
  )
}
