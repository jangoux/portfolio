import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { inViewMargin } from '../../../motion/presets'
import styles from './MangaQuote.module.css'

export interface MangaQuoteProps {
  /** Falas, na ordem; viram frases do mesmo balão. */
  messages: readonly string[]
  /** Quem disse (papel, nunca o nome). */
  cite: string
}

/** Linhas de ação saindo do centro do quadro, como num mangá. */
const RAYS = Array.from({ length: 28 }, (_, i) => (i * 360) / 28)

/**
 * Depoimento em quadro de mangá: personagem em contorno, sem rosto, linhas de ação
 * ao fundo e um balão de fala que entra com um pulo. Com movimento reduzido, aparece pronto.
 */
export function MangaQuote({ messages, cite }: MangaQuoteProps) {
  const root = useRef<HTMLElement>(null)
  const inView = useInView(root, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced

  return (
    <figure ref={root} className={styles.panel}>
      <svg className={styles.rays} viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {RAYS.map((deg, i) => (
          <motion.line
            key={deg}
            x1="0"
            y1={-38 - (i % 3) * 6}
            x2="0"
            y2="-160"
            transform={`rotate(${deg})`}
            initial={reduced ? false : { pathLength: 0 }}
            animate={show ? { pathLength: 1 } : undefined}
            transition={{ duration: 0.35, delay: (i % 7) * 0.03 }}
          />
        ))}
      </svg>

      <motion.svg
        className={styles.person}
        viewBox="0 0 160 170"
        aria-hidden="true"
        initial={reduced ? false : { y: 24, opacity: 0 }}
        animate={show ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <path className={styles.hair} d="M50 60C44 30 60 12 82 12s38 18 32 48l6 38-14-10-4-30H60l-4 30-14 10z" />
        <path d="M70 92v16M94 92v16" />
        <path d="M24 168c0-32 22-58 58-58s58 26 58 58" />
        <path d="M70 108c4 6 20 6 24 0" />
        <ellipse cx="82" cy="64" rx="22" ry="27" />
        <path className={styles.hair} d="M58 58c-2-16 8-26 24-26s26 10 24 26l-6-10-4 12-6-14-6 14-6-14-6 12z" />
      </motion.svg>

      <motion.div
        className={styles.balloon}
        initial={reduced ? false : { scale: 0.3, opacity: 0, rotate: -6 }}
        animate={show ? { scale: 1, opacity: 1, rotate: 0 } : undefined}
        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 14, delay: 0.3 }}
      >
        <blockquote className={styles.text}>
          {messages.map((m) => (
            <p key={m}>{m}</p>
          ))}
        </blockquote>
      </motion.div>

      <figcaption className={styles.cite}>{cite}</figcaption>
    </figure>
  )
}
