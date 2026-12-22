import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { transition } from '../../motion/presets'
import styles from './KnowledgeExplorer.module.css'

export interface ReasoningStep {
  /** Onde a IA está, ex.: "CLAUDE.md". */
  where: string
  /** O que ela pensa ao chegar ali, em primeira pessoa. */
  thought: string
  /** O que ela encontrou de útil. */
  found: readonly string[]
  /** Para onde vai depois, e por quê. */
  next?: string
}

export interface KnowledgeExplorerProps {
  title: string
  /** O pedido que dispara o raciocínio. */
  request: string
  steps: readonly ReasoningStep[]
  moreLabel: string
  restartLabel: string
}

/**
 * O raciocínio da IA pela knowledge, passo a passo: a cada clique, ela chega num arquivo,
 * pensa sobre o que achou e decide para onde ir. Os passos se acumulam como uma trilha.
 * Com movimento reduzido, os passos aparecem sem transição.
 */
export function KnowledgeExplorer({ title, request, steps, moreLabel, restartLabel }: KnowledgeExplorerProps) {
  const [shown, setShown] = useState(1)
  const reduced = useReducedMotion()
  const last = useRef<HTMLLIElement>(null)
  const done = shown >= steps.length

  useEffect(() => {
    if (shown > 1) last.current?.focus({ preventScroll: true })
  }, [shown])

  return (
    <figure className={styles.root} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <p className={styles.request}>
        <span className={styles.requestLabel}>Pedido</span>
        {request}
      </p>

      <ol className={styles.trail} aria-live="polite">
        <AnimatePresence initial={false}>
          {steps.slice(0, shown).map((s, i) => (
            <motion.li
              key={s.where}
              ref={i === shown - 1 ? last : undefined}
              tabIndex={-1}
              className={styles.step}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduced ? { duration: 0 } : transition.enter}
            >
              <span className={styles.where}>{s.where}</span>
              <p className={styles.thought}>{s.thought}</p>
              <p className={styles.found}>
                <span>Achou:</span> {s.found.join(' · ')}
              </p>
              {s.next && i < shown - 1 && <p className={styles.next}>↳ {s.next}</p>}
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      <div className={styles.actions}>
        {!done && steps[shown - 1].next && <p className={styles.pending}>↳ {steps[shown - 1].next}</p>}
        {done ? (
          <button type="button" className={styles.button} onClick={() => setShown(1)}>
            {restartLabel}
          </button>
        ) : (
          <button type="button" className={styles.button} data-primary onClick={() => setShown(shown + 1)}>
            {moreLabel}
          </button>
        )}
      </div>
    </figure>
  )
}
