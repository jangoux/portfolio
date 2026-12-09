/**
 * Fotos do Ivan. Caminho dentro de `public/` ou `null` enquanto não chegam:
 * com `null`, a página mostra um placeholder do mesmo tamanho.
 * Textos alternativos ficam nos JSONs de idioma em `home.photos.<chave>`.
 */
export const photos: Record<'professional' | 'personal' | 'waving', string | null> = {
  professional: null,
  personal: null,
  waving: null,
}
