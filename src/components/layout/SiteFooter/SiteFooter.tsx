import { useTranslation } from 'react-i18next'
import { Container } from '../../ui/Container'
import styles from './SiteFooter.module.css'

export type SiteFooterProps = Record<string, never>

export function SiteFooter() {
  const { t } = useTranslation()
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.row}>
          <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
          <p className={styles.muted}>{t('language.geoNotice')}</p>
          <p className={styles.muted}>{t('footer.builtWith')}</p>
        </div>
      </Container>
    </footer>
  )
}
