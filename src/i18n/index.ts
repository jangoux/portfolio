import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { initialLocale } from './detectLocale'
import { DEFAULT_LOCALE, LOCALES } from './locales'
import en from './messages/en.json'
import es from './messages/es.json'
import fr from './messages/fr.json'
import ptBR from './messages/pt-BR.json'
import ptPT from './messages/pt-PT.json'

export const resources = {
  'pt-BR': { translation: ptBR },
  'pt-PT': { translation: ptPT },
  en: { translation: en },
  es: { translation: es },
  fr: { translation: fr },
} as const

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLocale(),
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: LOCALES.map((l) => l.code),
  interpolation: { escapeValue: false }, // o React já escapa
  returnNull: false,
})

export default i18n
