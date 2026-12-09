import type { ReactNode } from 'react'
import styles from './CaseScene.module.css'

export interface CaseSceneProps {
  /** Tela de fundo (geralmente um DeviceFrame de navegador). */
  back: ReactNode
  /** Peça da frente, sobreposta no canto de baixo. Sem ela, a tela de fundo ocupa o bloco. */
  front?: ReactNode
  /** Terceira peça, no canto de cima: o resultado ou outra área usando o produto. */
  extra?: ReactNode
  /** Cor do bloco atrás das telas. */
  tone?: 'accent' | 'inverse' | 'surface'
  /** `true` inclina a peça da frente (o card controla via hover/foco). */
  active?: boolean
  /**
   * `spread`: as peças se espalham no hover, como um recorte do produto.
   * `assemble`: as peças começam soltas e se encaixam no hover, como um fluxo que se fecha.
   * `zoom`: uma tela só, grande; no hover ela se aproxima.
   */
  layout?: 'spread' | 'assemble' | 'zoom'
}

/**
 * Composição de duas telas: uma ao fundo e uma peça na frente, como num recorte do produto.
 * Tudo escala com a largura do bloco (container query), então serve no hero e nos cards.
 */
export function CaseScene({ back, front, extra, tone = 'accent', active = false, layout = 'spread' }: CaseSceneProps) {
  return (
    <div className={styles.scene} data-tone={tone} data-layout={layout} data-active={active || undefined}>
      <div className={styles.stage}>
        <div className={styles.back}>{back}</div>
        {extra && <div className={styles.extra}>{extra}</div>}
        {front && <div className={styles.front}>{front}</div>}
      </div>
    </div>
  )
}
