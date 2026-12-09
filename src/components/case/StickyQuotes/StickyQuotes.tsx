import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { inViewMargin } from '../../../motion/presets'
import styles from './StickyQuotes.module.css'

export interface StickyQuotesProps {
  /** Frases, na ordem em que são coladas. */
  messages: readonly string[]
  /** Quem disse (papel, nunca nome de servidor). */
  cite: string
}

const TONES = ['rose', 'mint', 'peach', 'sky'] as const
const TILT = [-4, 3, -2, 4]

/** Citações como bilhetes colados no mural: cada um cai e gruda, um depois do outro. */
export function StickyQuotes({ messages, cite }: StickyQuotesProps) {
  const root = useRef<HTMLElement>(null)
  const inView = useInView(root, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced

  return (
    <figure ref={root} className={styles.root} data-wide>
      <ul role="list" className={styles.board}>
        {messages.map((m, i) => (
          <motion.li
            key={m}
            className={styles.note}
            data-tone={TONES[i % TONES.length]}
            initial={false}
            animate={
              show
                ? { opacity: 1, y: 0, rotate: TILT[i % TILT.length], scale: 1 }
                : { opacity: 0, y: -40, rotate: TILT[i % TILT.length] * 4, scale: 1.08 }
            }
            transition={
              reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 18, delay: 0.15 + i * 0.35 }
            }
          >
            <span className={styles.tape} aria-hidden="true" />
            <blockquote className={styles.text}>{m}</blockquote>
          </motion.li>
        ))}
      </ul>
      <figcaption className={styles.cite}>{cite}</figcaption>
    </figure>
  )
}
