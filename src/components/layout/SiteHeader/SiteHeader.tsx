import { useEffect, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { links, publicAsset } from '../../../content/links'
import { useLocale } from '../../../hooks/useLocale'
import { LinkUnderline } from '../../motion/LinkUnderline'
import { Container } from '../../ui/Container'
import { LanguageMenu } from '../../ui/LanguageMenu'
import { useScrolled } from '../../../hooks/useScrolled'
import styles from './SiteHeader.module.css'

export interface SiteHeaderProps {
  /** `overlay`: transparente sobre o hero. `solid`: com fundo e divisor. */
  variant?: 'solid' | 'overlay'
}

export function SiteHeader({ variant = 'solid' }: SiteHeaderProps) {
  const { t } = useTranslation()
  const { locale, locales, setLocale } = useLocale()
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const current = locales.find((l) => l.code === locale)
  const scrolled = useScrolled()

  // Fecha o menu do celular ao navegar
  const [lastLocation, setLastLocation] = useState(pathname + hash)
  if (lastLocation !== pathname + hash) {
    setLastLocation(pathname + hash)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const home = `/${locale}`
  const nav = [
    { key: 'cases', node: <LinkUnderline to={`${home}#cases`}>{t('nav.cases')}</LinkUnderline> },
    { key: 'about', node: <LinkUnderline to={`${home}#about`}>{t('nav.about')}</LinkUnderline> },
    links.cv && {
      key: 'cv',
      node: (
        <LinkUnderline href={publicAsset(links.cv)} target="_blank" rel="noreferrer">
          {t('nav.cv')}
        </LinkUnderline>
      ),
    },
    { key: 'contact', node: <LinkUnderline to={`${home}#contact`}>{t('nav.contact')}</LinkUnderline> },
  ].filter((item) => !!item)

  const languageProps = {
    options: locales,
    value: locale,
    onChange: setLocale,
    menuLabel: t('language.label'),
    buttonLabel: t('language.change', { language: current?.label }),
  }

  return (
    <header className={styles.header} data-variant={variant} data-scrolled={scrolled || undefined}>
      <Container>
        <div className={styles.bar}>
          <Link to={home} className={styles.brand} aria-label={t('a11y.home')}>
            {t('home.hero.firstName')} {t('home.hero.lastName')}
          </Link>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={styles.toggleIcon} data-open={open} aria-hidden="true" />
            <span className={styles.toggleText}>{open ? t('a11y.closeMenu') : t('a11y.openMenu')}</span>
          </button>

          <div id={panelId} className={styles.panel} data-open={open}>
            <nav aria-label={t('a11y.mainNav')}>
              <ul role="list" className={styles.nav}>
                {nav.map((item) => (
                  <li key={item.key}>{item.node}</li>
                ))}
              </ul>
            </nav>
            <div className={styles.languageDesktop}>
              <LanguageMenu {...languageProps} />
            </div>
            <div className={styles.languageMobile}>
              <LanguageMenu {...languageProps} variant="inline" />
            </div>
          </div>
        </div>
      </Container>
    </header>
  )
}
