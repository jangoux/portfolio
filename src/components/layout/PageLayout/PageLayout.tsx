import type { MouseEvent, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useScrollToHash } from '../../../hooks/useScrollToHash'
import { VisuallyHidden } from '../../ui/VisuallyHidden'
import { SiteFooter } from '../SiteFooter'
import { SiteHeader, type SiteHeaderProps } from '../SiteHeader'
import styles from './PageLayout.module.css'

export interface PageLayoutProps {
  children: ReactNode
  header?: SiteHeaderProps['variant']
}

const skipToMain = (e: MouseEvent) => {
  e.preventDefault()
  document.getElementById('main')?.focus()
}

/** Pular para o conteúdo → cabeçalho → <main> → rodapé. */
export function PageLayout({ children, header = 'solid' }: PageLayoutProps) {
  const { t } = useTranslation()
  useScrollToHash()

  return (
    <div className={styles.page}>
      {/* href só para ser link de verdade; com HashRouter o foco é movido por JS */}
      <VisuallyHidden as="a" href="#main" focusable onClick={skipToMain}>
        {t('a11y.skipToContent')}
      </VisuallyHidden>
      <SiteHeader variant={header} />
      <main id="main" tabIndex={-1} className={styles.main}>
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
