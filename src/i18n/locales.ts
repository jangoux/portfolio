/**
 * Idiomas do portfólio. Para adicionar um idioma: incluir aqui,
 * criar src/i18n/messages/<codigo>.json e, se quiser, os cases traduzidos.
 */
export const LOCALES = [
  { code: 'pt-BR', label: 'Português (Brasil)', short: 'PT-BR' },
  { code: 'pt-PT', label: 'Português (Portugal)', short: 'PT-PT' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
] as const;

export type Locale = (typeof LOCALES)[number]['code'];
export const DEFAULT_LOCALE: Locale = 'pt-BR';
export const STORAGE_KEY = 'ij-locale';

/** País (ISO 3166-1 alfa-2, vindo do IP) → idioma. O que não estiver aqui cai em inglês. */
export const COUNTRY_TO_LOCALE: Record<string, Locale> = {
  BR: 'pt-BR',
  // Lusofonia fora do Brasil usa a norma europeia
  PT: 'pt-PT', AO: 'pt-PT', MZ: 'pt-PT', CV: 'pt-PT', GW: 'pt-PT', ST: 'pt-PT', TL: 'pt-PT',
  // Hispanofonia
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es', BO: 'es',
  PY: 'es', UY: 'es', CR: 'es', PA: 'es', DO: 'es', GT: 'es', HN: 'es', SV: 'es', NI: 'es', CU: 'es',
  // Francofonia
  FR: 'fr', BE: 'fr', LU: 'fr', MC: 'fr', SN: 'fr', CI: 'fr', CM: 'fr', ML: 'fr', BF: 'fr',
  NE: 'fr', TG: 'fr', BJ: 'fr', GA: 'fr', CG: 'fr', CD: 'fr', MG: 'fr', HT: 'fr',
};
