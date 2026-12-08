import { useCallback, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageLayout } from '../../components/layout/PageLayout'
import { Button } from '../../components/ui/Button'
import { Container } from '../../components/ui/Container'
import { Label } from '../../components/ui/Label'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocale } from '../../hooks/useLocale'
import { TetrisBoard } from '../../interactive/TetrisBoard'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  const { t } = useTranslation()
  const { locale } = useLocale()
  const [fitted, setFitted] = useState(false)
  const helpId = useId()
  const onFirstLine = useCallback(() => setFitted(true), [])
  useDocumentTitle(t('meta.notFoundTitle'))

  const keys = [
    { keys: ['←', '→'], label: t('notFound.keys.move') },
    { keys: ['↑'], label: t('notFound.keys.rotate') },
    { keys: ['↓'], label: t('notFound.keys.drop') },
  ]

  return (
    <PageLayout>
      <Container>
        <div className={styles.layout}>
          <div className={styles.text}>
            <Label as="p" tone="muted">{t('notFound.eyebrow')}</Label>
            <h1 className={styles.title}>
              {t('notFound.titleLine1')}
              <br />
              {t('notFound.titleLine2')}
            </h1>
            <p className={styles.lead}>{t('notFound.lead')}</p>

            <div className={styles.help} id={helpId}>
              <ul role="list" className={styles.keys}>
                {keys.map((k) => (
                  <li key={k.label}>
                    {k.keys.map((key) => (
                      <kbd key={key}>{key}</kbd>
                    ))}
                    <span>{k.label}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.hint}>{t('notFound.hint')}</p>
            </div>

            <p className={styles.success} role="status">
              {fitted ? t('notFound.success') : ''}
            </p>

            <div className={styles.actions}>
              <Button to={`/${locale}`} pulse={fitted}>
                {t('notFound.home')}
              </Button>
              <Button to={`/${locale}#cases`} variant="secondary">
                {t('notFound.cases')}
              </Button>
            </div>
          </div>

          <TetrisBoard
            describedBy={helpId}
            onFirstLine={onFirstLine}
            labels={{
              board: t('notFound.game.label'),
              score: t('notFound.game.score'),
              lines: t('notFound.game.lines'),
              next: t('notFound.game.next'),
            }}
          />
        </div>
      </Container>
    </PageLayout>
  )
}
