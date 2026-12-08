import type { ReactNode } from 'react'
import styles from './Figure.module.css'

export interface FigureProps {
  /** Importe a imagem no MDX (`import tela from './imagens/tela.png'`) e passe aqui. */
  src: string
  /** Obrigatório. Use "" só se a imagem for puramente decorativa. */
  alt: string
  caption?: ReactNode
  /** `wide` passa da coluna de texto. */
  size?: 'text' | 'wide'
  /** Fundo ardósia atrás da imagem, como nas ilustrações. */
  backdrop?: boolean
}

export function Figure({ src, alt, caption, size = 'text', backdrop = false }: FigureProps) {
  return (
    <figure className={styles.figure} data-size={size}>
      <div className={styles.frame} data-backdrop={backdrop || undefined}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}
