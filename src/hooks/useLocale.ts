import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { saveLocale } from '../i18n/detectLocale'
import { DEFAULT_LOCALE, LOCALES, type Locale } from '../i18n/locales'
import { isLocale, swapLocaleInPath } from '../i18n/paths'

/** Idioma atual (vem da URL) e troca de idioma mantendo página e posição. */
export function useLocale() {
  const { locale: param } = useParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { i18n } = useTranslation()
  // Fora de /:locale (ex.: 404 de nível superior) vale o idioma já carregado
  const locale: Locale = isLocale(param) ? param : isLocale(i18n.language) ? i18n.language : DEFAULT_LOCALE

  const setLocale = useCallback(
    (next: Locale) => {
      saveLocale(next)
      if (next === locale) return
      if (isLocale(param)) navigate(swapLocaleInPath(pathname, next), { preventScrollReset: true })
      else void i18n.changeLanguage(next)
    },
    [locale, navigate, pathname, param, i18n],
  )

  return { locale, locales: LOCALES, setLocale }
}
