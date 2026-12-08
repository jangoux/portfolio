import type { ReactNode } from 'react'
import styles from './DeviceFrame.module.css'

export interface DeviceFrameProps {
  /** Tela dentro do aparelho. */
  children: ReactNode
  /** `browser`: janela de navegador ou editor, com barra de título. `phone`: celular. */
  kind?: 'browser' | 'phone'
  /** Cor da moldura: `light` (cinza quente) ou `dark` (grafite). */
  tone?: 'light' | 'dark'
  /** Texto da barra (endereço ou nome do arquivo), só no `browser`. */
  bar?: string
}

/** Moldura flat, sem sombra nem brilho. Decorativa: quem usa dá o texto alternativo. */
export function DeviceFrame({ children, kind = 'browser', tone = 'light', bar }: DeviceFrameProps) {
  return (
    <div className={styles.frame} data-kind={kind} data-tone={tone}>
      {kind === 'browser' && (
        <div className={styles.bar}>
          <span className={styles.dots}>
            <span />
            <span />
            <span />
          </span>
          {bar && <span className={styles.address}>{bar}</span>}
        </div>
      )}
      <div className={styles.screen}>{children}</div>
    </div>
  )
}
