import type { ReactNode } from 'react'
import styles from './MediaSplit.module.css'

export interface MediaSplitProps {
  src: string
  alt: string
  /** Texto ao lado da imagem. */
  children: ReactNode
  /** Legenda curta abaixo da imagem. */
  caption?: string
}

/** Texto à esquerda e a imagem à direita, num quadro com o fundo do case. No celular, empilha. */
export function MediaSplit({ src, alt, children, caption }: MediaSplitProps) {
  return (
    <div className={styles.split} data-wide>
      <div className={styles.text}>{children}</div>
      <div className={styles.stage}>
        <img src={src} alt={alt} className={styles.image} />
        {caption && <p className={styles.caption}>{caption}</p>}
      </div>
    </div>
  )
}
