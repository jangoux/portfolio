import 'i18next'
import type ptBR from './messages/pt-BR.json'

/** pt-BR é a fonte: chaves erradas viram erro de tipo. */
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: typeof ptBR }
  }
}
