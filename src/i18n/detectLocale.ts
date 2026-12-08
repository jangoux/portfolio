import { COUNTRY_TO_LOCALE, DEFAULT_LOCALE, LOCALES, STORAGE_KEY, type Locale } from './locales';

/**
 * Ordem de decisão do idioma:
 *   1. Idioma na URL (#/en/cases/...): link compartilhado manda.
 *   2. Escolha feita no menu (localStorage): o visitante manda.
 *   3. País pelo IP: o pedido do Ivan. Só uma consulta, com tempo limite curto.
 *   4. Idioma do navegador: reserva se o IP falhar (bloqueador, rede lenta).
 *   5. pt-BR.
 *
 * O GitHub Pages é estático, então o país vem de uma API externa no navegador.
 * A API recebe o IP do visitante: citar isso numa nota de privacidade curta.
 */

const GEO_ENDPOINT = 'https://api.country.is/'; // responde { ip, country }
const GEO_TIMEOUT_MS = 1500;
const GEO_CACHE_KEY = 'ij-geo-country';

const isLocale = (value: string | null | undefined): value is Locale =>
  !!value && LOCALES.some((l) => l.code === value);

function safeStorage(kind: 'local' | 'session') {
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function localeFromUrl(): Locale | null {
  const first = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return isLocale(first) ? first : null;
}

export function savedLocale(): Locale | null {
  const value = safeStorage('local')?.getItem(STORAGE_KEY);
  return isLocale(value) ? value : null;
}

export function saveLocale(locale: Locale) {
  safeStorage('local')?.setItem(STORAGE_KEY, locale);
}

async function countryFromIp(): Promise<string | null> {
  const cached = safeStorage('session')?.getItem(GEO_CACHE_KEY);
  if (cached) return cached;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), GEO_TIMEOUT_MS);
  try {
    const res = await fetch(GEO_ENDPOINT, { signal: controller.signal });
    if (!res.ok) return null;
    const { country } = (await res.json()) as { country?: string };
    if (country) safeStorage('session')?.setItem(GEO_CACHE_KEY, country);
    return country ?? null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function localeFromBrowser(): Locale | null {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const lower = tag.toLowerCase();
    if (lower === 'pt-pt' || lower.startsWith('pt-ao') || lower.startsWith('pt-mz')) return 'pt-PT';
    if (lower.startsWith('pt')) return 'pt-BR';
    if (lower.startsWith('en')) return 'en';
    if (lower.startsWith('es')) return 'es';
    if (lower.startsWith('fr')) return 'fr';
  }
  return null;
}

/** Resolve rápido o que dá para saber sem rede (para o primeiro render). */
export function initialLocale(): Locale {
  return localeFromUrl() ?? savedLocale() ?? localeFromBrowser() ?? DEFAULT_LOCALE;
}

/** Resolve o idioma completo, incluindo o IP. Só troca se nada explícito existir. */
export async function detectLocale(): Promise<Locale> {
  const explicit = localeFromUrl() ?? savedLocale();
  if (explicit) return explicit;

  const country = await countryFromIp();
  if (country) return COUNTRY_TO_LOCALE[country.toUpperCase()] ?? 'en';

  return localeFromBrowser() ?? DEFAULT_LOCALE;
}
