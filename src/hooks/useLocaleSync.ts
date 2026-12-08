import { useEffect, useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import type { Locale } from '../i18n/locales'

/** Mantém i18next, <html lang> e a meta description (o <title> é de cada página, via useDocumentTitle) alinhados ao idioma da URL. */
export function useLocaleSync(locale: Locale) {
  const { t, i18n } = useTranslation()

  // antes de pintar, para não piscar o idioma anterior
  useLayoutEffect(() => {
    if (i18n.language !== locale) void i18n.changeLanguage(locale)
  }, [i18n, locale])

  useEffect(() => {
    document.documentElement.lang = locale
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.append(meta)
    }
    meta.content = t('meta.description')
  }, [locale, t])
}
