/**
 * Faixa "Já colaborei com". Nomes próprios: não passam por tradução.
 * `logo`: caminho do arquivo dentro de `public/` (SVG de preferência, uma cor só).
 * Sem logo, aparece o nome em texto.
 */
export interface Client {
  name: string
  logo?: string
}

export const clients: readonly Client[] = [
  { name: 'FADESP · SEFA/PA' },
  { name: 'OdontoPrev' },
  { name: 'Paguru' },
  { name: 'Encibra' },
  { name: '2GoBank' },
]
