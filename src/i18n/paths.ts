import { LOCALES, type Locale } from './locales'

export const isLocale = (value: string | null | undefined): value is Locale =>
  !!value && LOCALES.some((l) => l.code === value)

/** Troca o prefixo de idioma mantendo o resto do caminho: /en/cases/x → /fr/cases/x. */
export function swapLocaleInPath(pathname: string, locale: Locale): string {
  const [, , ...rest] = pathname.split('/')
  return ['', locale, ...rest].join('/').replace(/\/$/, '') || `/${locale}`
}
