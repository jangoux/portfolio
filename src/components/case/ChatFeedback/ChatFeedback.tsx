import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { inViewMargin, transition } from '../../../motion/presets'
import styles from './ChatFeedback.module.css'

export interface ChatFeedbackProps {
  /** Mensagens, na ordem em que foram enviadas. */
  messages: readonly string[]
  /** Quem disse (papel, nunca o nome). */
  cite: string
}

/** Tempo de cada mensagem: 600 ms digitando e um respiro antes da próxima. */
const TYPING = 0.6
const STEP = 1.1

/**
 * Feedback em forma de conversa: uma pessoa em contorno, sem rosto, no notebook,
 * e os balões entrando um a um, cada um precedido pelos três pontinhos de digitação.
 */
export function ChatFeedback({ messages, cite }: ChatFeedbackProps) {
  const root = useRef<HTMLElement>(null)
  const inView = useInView(root, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced

  return (
    <figure ref={root} className={styles.root}>
      <svg className={styles.person} viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="46" r="24" />
        <path d="M30 140c0-30 22-52 50-52s50 22 50 52" />
        <path d="M44 120h72l10 26H34z" />
        <path d="M20 146h120" />
      </svg>

      <div className={styles.chat}>
        <ul role="list" className={styles.list}>
          {messages.map((m, i) => (
            <li key={m} className={styles.item}>
              {!reduced && (
                <motion.span
                  className={styles.typing}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={show ? { opacity: [0, 1, 1, 0] } : undefined}
                  transition={{ duration: TYPING, times: [0, 0.1, 0.9, 1], delay: i * STEP }}
                >
                  <span />
                  <span />
                  <span />
                </motion.span>
              )}
              <motion.blockquote
                className={styles.bubble}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={show ? { opacity: 1, y: 0 } : undefined}
                transition={{ ...transition.enter, delay: reduced ? 0 : i * STEP + TYPING }}
              >
                {m}
              </motion.blockquote>
            </li>
          ))}
        </ul>
        <figcaption className={styles.cite}>{cite}</figcaption>
      </div>
    </figure>
  )
}
