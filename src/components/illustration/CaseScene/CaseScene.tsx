import type { ReactNode } from 'react'
import styles from './CaseScene.module.css'

export interface CaseSceneProps {
  /** Tela de fundo (geralmente um DeviceFrame de navegador). */
  back: ReactNode
  /** Peça da frente, sobreposta no canto de baixo. */
  front: ReactNode
  /** Terceira peça, no canto de cima: o resultado ou outra área usando o produto. */
  extra?: ReactNode
  /** Cor do bloco atrás das telas. */
  tone?: 'accent' | 'inverse' | 'surface'
  /** `true` inclina a peça da frente (o card controla via hover/foco). */
  active?: boolean
}

/**
 * Composição de duas telas: uma ao fundo e uma peça na frente, como num recorte do produto.
 * Tudo escala com a largura do bloco (container query), então serve no hero e nos cards.
 */
export function CaseScene({ back, front, extra, tone = 'accent', active = false }: CaseSceneProps) {
  return (
    <div className={styles.scene} data-tone={tone} data-active={active || undefined}>
      <div className={styles.stage}>
        <div className={styles.back}>{back}</div>
        {extra && <div className={styles.extra}>{extra}</div>}
        <div className={styles.front}>{front}</div>
      </div>
    </div>
  )
}
