import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease, inViewMargin } from '../../../motion/presets'
import styles from './AnnotatedFigure.module.css'

export interface Annotation {
  /** Ponto na imagem, em % da largura e da altura visível. */
  x: number
  y: number
  label: string
}

export interface AnnotatedFigureProps {
  src: string
  alt: string
  /** Proporção visível da imagem (largura / altura). */
  ratio?: number
  notes: readonly Annotation[]
  caption?: ReactNode
}

/** A imagem ocupa a fração SHOT da largura; os rótulos começam em NOTES. */
const SHOT = 0.64
const NOTES = 0.7
const HEAD = 11

/**
 * Print com setas desenhadas à mão: imagem à esquerda, rótulos na margem direita
 * e uma seta curva de cada rótulo até o ponto numerado. Ao entrar na tela, as setas
 * se desenham uma a uma. No celular, os rótulos viram lista numerada.
 */
export function AnnotatedFigure({ src, alt, ratio, notes, caption }: AnnotatedFigureProps) {
  const stage = useRef<HTMLDivElement>(null)
  const inView = useInView(stage, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const [size, setSize] = useState({ w: 0, h: 0 })
  const show = inView || reduced

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const delay = (i: number) => (reduced ? 0 : 0.2 + i * 0.35)
  const t = (d: number, i: number, extra = 0) =>
    reduced ? { duration: 0 } : { duration: d, delay: delay(i) + extra, ease: ease.enter }

  return (
    <figure className={styles.figure}>
      <div ref={stage} className={styles.stage}>
        <div className={styles.shot} style={ratio ? { aspectRatio: String(ratio) } : undefined}>
          <img src={src} alt={alt} loading="lazy" decoding="async" />
          {notes.map((n, i) => (
            <motion.span
              key={n.label}
              className={styles.dot}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              aria-hidden="true"
              initial={false}
              animate={show ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -90 }}
              transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 14, delay: delay(i) + 0.45 }}
            >
              {i + 1}
            </motion.span>
          ))}
        </div>

        {size.w > 0 && (
          <svg className={styles.lines} viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
            {notes.map((n, i) => {
              const a = arrow(n, i, size.w, size.h)
              return (
                <g key={n.label}>
                  <motion.path
                    className={styles.line}
                    d={a.body}
                    initial={false}
                    animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
                    transition={t(0.55, i)}
                  />
                  <motion.path
                    className={styles.line}
                    d={a.head}
                    initial={false}
                    animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
                    transition={t(0.15, i, 0.5)}
                  />
                </g>
              )
            })}
          </svg>
        )}

        <ol role="list" className={styles.notes}>
          {notes.map((n, i) => (
            <motion.li
              key={n.label}
              className={styles.note}
              style={{ top: `${n.y}%` }}
              initial={false}
              animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
              transition={t(0.4, i)}
            >
              <span className={styles.noteNumber} aria-hidden="true">
                {i + 1}
              </span>
              {n.label}
            </motion.li>
          ))}
        </ol>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}

/** Seta curva, com leve barriga alternando para cima e para baixo, terminando antes do ponto. */
function arrow(n: Annotation, i: number, w: number, h: number) {
  const x1 = w * NOTES - 10
  const y1 = (n.y / 100) * h
  const tx = (n.x / 100) * w * SHOT
  const ty = y1
  const dx = x1 - tx
  const bend = (i % 2 ? 1 : -1) * Math.min(48, dx * 0.18)
  // Termina a ~20px do centro do ponto, vindo de cima/baixo conforme a curva.
  const c1x = x1 - dx * 0.3
  const c1y = y1 + bend
  const c2x = tx + dx * 0.25
  const c2y = ty + bend * 1.6
  const ang = Math.atan2(ty - c2y, tx - c2x)
  const ex = tx - Math.cos(ang) * 20
  const ey = ty - Math.sin(ang) * 20
  const body = `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`
  const p = (da: number) => `${ex - Math.cos(ang + da) * HEAD} ${ey - Math.sin(ang + da) * HEAD}`
  const head = `M ${p(-0.5)} L ${ex} ${ey} L ${p(0.5)}`
  return { body, head }
}
