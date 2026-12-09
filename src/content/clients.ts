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
  { name: 'FADESP' },
  { name: 'SEFA/PA' },
  { name: 'OdontoPrev', logo: 'clients/odontoprev.svg' }, // Wikimedia Commons
  { name: 'Paguru', logo: 'clients/paguru.svg' }, // site oficial (paguru.com.br)
  { name: 'Encibra', logo: 'clients/encibra.svg' }, // site oficial (encibra.com.br)
  { name: '2GoBank', logo: 'clients/2gobank.svg' }, // vetorizada a partir de imagem enviada pelo Ivan
]
