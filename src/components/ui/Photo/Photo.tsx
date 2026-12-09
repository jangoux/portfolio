import type { CSSProperties } from 'react'
import styles from './Photo.module.css'

export interface PhotoProps {
  /** Texto alternativo; também é a legenda do placeholder. */
  alt: string
  /** Caminho da imagem. Sem `src`, mostra um placeholder no lugar. */
  src?: string
  /** Rótulo visível do placeholder (ex.: "Foto · Ivan acenando"). */
  placeholder?: string
  tone?: 'accent' | 'inverse'
  /** `rounded`: cantos iguais. `arch`: só o topo arredondado, cortado embaixo. */
  shape?: 'rounded' | 'arch'
  /** Altura do bloco (ex.: '380px'). A largura vem do contêiner. */
  height?: string
}

/** Foto ou placeholder com o mesmo tamanho: trocar por imagem é só passar `src`. */
export function Photo({ alt, src, placeholder, tone = 'accent', shape = 'rounded', height }: PhotoProps) {
  const style = height ? ({ '--photo-height': height } as CSSProperties) : undefined
  if (src) {
    return <img className={styles.photo} data-shape={shape} style={style} src={src} alt={alt} loading="lazy" />
  }
  return (
    <div className={styles.photo} data-shape={shape} data-tone={tone} data-placeholder style={style} role="img" aria-label={alt}>
      <span aria-hidden="true">{placeholder ?? alt}</span>
    </div>
  )
}
