import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import styles from './BuscaClone.module.css'

/** Desenha a tela na largura de verdade (`width`) e encolhe para caber no espaço que tiver. */
export function Scaled({ width, children }: { width: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState({ scale: 1, height: 0 })
  useLayoutEffect(() => {
    const el = box.current
    const content = inner.current
    if (!el || !content) return
    const update = () => {
      const scale = Math.min(1, el.clientWidth / width)
      setFit({ scale, height: content.offsetHeight * scale })
    }
    const ro = new ResizeObserver(update)
    ro.observe(el)
    ro.observe(content)
    return () => ro.disconnect()
  }, [width])
  return (
    <div ref={box} className={styles.scaled} style={{ height: fit.height || undefined }}>
      <div ref={inner} style={{ width, transform: `scale(${fit.scale})` }}>
        {children}
      </div>
    </div>
  )
}
