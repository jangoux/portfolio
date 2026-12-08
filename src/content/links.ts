/** Contatos e arquivos. `null` = ainda não definido: o link some da interface. */
export interface Links {
  email: string
  linkedin: string
  /** Número com DDI, só dígitos, para montar https://wa.me/<número>. */
  whatsapp: string | null
  /** Caminho do PDF dentro de `public/` (ex.: `cv/ivan-jangoux.pdf`). */
  cv: string | null
}

export const links: Links = {
  email: 'jangoux@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ivanjangoux/',
  whatsapp: '5591988905836',
  cv: 'cv/ivan-jangoux-cv.pdf', // só em português por enquanto; o mesmo arquivo em todos os idiomas
}

export const mailto = (email: string) => `mailto:${email}`
export const whatsappUrl = (number: string) => `https://wa.me/${number}`
export const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`
