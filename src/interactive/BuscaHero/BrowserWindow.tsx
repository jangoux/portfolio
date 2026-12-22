import type { ReactNode } from 'react'
import styles from './BuscaHero.module.css'

/** Janela de navegador do topo dos cases: barra com os três pontos e o título, e o conteúdo embaixo. */
export function BrowserWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.browser}>
      <div className={styles.chrome} aria-hidden="true">
        <span />
        <span />
        <span />
        <b>{title}</b>
      </div>
      <div className={styles.viewport} data-scroll-viewport>
        {children}
      </div>
    </div>
  )
}

/** Topo de case com um print dentro da janela de navegador. */
export function ScreenshotHero({ title, src, alt }: { title: string; src: string; alt: string }) {
  return (
    <BrowserWindow title={title}>
      <img className={styles.shot} src={src} alt={alt} />
    </BrowserWindow>
  )
}
