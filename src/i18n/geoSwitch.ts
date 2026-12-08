import { detectLocale, localeFromUrl, savedLocale } from './detectLocale'
import type { Locale } from './locales'

/**
 * A consulta de IP só acontece quando o visitante chega em `/` sem escolha salva.
 * A página abre no idioma do navegador; se o IP apontar outro, troca uma vez,
 * desde que o visitante ainda não tenha interagido (ver useGeoLocaleSwitch).
 */
let pending: Promise<Locale> | null = null

export function startGeoDetection() {
  if (pending || localeFromUrl() || savedLocale()) return
  pending = detectLocale()
}

export function pendingGeoDetection() {
  return pending
}

export function finishGeoDetection() {
  pending = null
}
