import type { ReactNode } from 'react'
import styles from './AnnotatedFigure.module.css'

export interface Annotation {
  /** Ponto na imagem, em % da largura e da altura visível (depois do corte). */
  x: number
  y: number
  label: string
}

export interface AnnotatedFigureProps {
  src: string
  alt: string
  /** Proporção visível da imagem (largura / altura), para cortar o rodapé de prints longos. */
  ratio?: number
  notes: readonly Annotation[]
  caption?: ReactNode
}

/**
 * Print com setas: a imagem à esquerda, rótulos na margem direita e uma linha
 * de cada rótulo até o ponto numerado. No celular, os rótulos viram lista numerada.
 */
export function AnnotatedFigure({ src, alt, ratio, notes, caption }: AnnotatedFigureProps) {
  return (
    <figure className={styles.figure}>
      <div className={styles.stage}>
        <div className={styles.shot} style={ratio ? { aspectRatio: String(ratio) } : undefined}>
          <img src={src} alt={alt} loading="lazy" decoding="async" />
          {notes.map((n, i) => (
            <span key={n.label} className={styles.dot} style={{ left: `${n.x}%`, top: `${n.y}%` }} aria-hidden="true">
              {i + 1}
            </span>
          ))}
        </div>

        {/* Linhas: do rótulo (margem) até o ponto (imagem). Coordenadas em % do palco. */}
        <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {notes.map((n) => (
            <line key={n.label} className={styles.line} {...lineCoords(n)} />
          ))}
        </svg>

        <ol role="list" className={styles.notes}>
          {notes.map((n, i) => (
            <li key={n.label} className={styles.note} style={{ top: `${n.y}%` }}>
              <span className={styles.noteNumber} aria-hidden="true">
                {i + 1}
              </span>
              {n.label}
            </li>
          ))}
        </ol>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}

/** A imagem ocupa a fração SHOT da largura; os rótulos começam em NOTES. */
const SHOT = 64
const NOTES = 70
function lineCoords(n: Annotation) {
  return { x1: NOTES - 1, y1: n.y, x2: (n.x * SHOT) / 100, y2: n.y }
}
