import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { transition } from '../../motion/presets'
import styles from './KnowledgeExplorer.module.css'

export interface KnowledgeStop {
  /** Nome da parada, ex.: "CLAUDE.md". */
  label: string
  /** O que é, em uma frase. */
  summary: string
  /** Exemplos concretos do que tem ali. */
  examples: readonly string[]
  /** Por que a IA segue para a próxima parada. */
  next?: string
}

export interface KnowledgeExplorerProps {
  title: string
  stops: readonly KnowledgeStop[]
  examplesLabel: string
}

/**
 * Paradas da knowledge: abas à esquerda; à direita, o que é cada parada e exemplos do que
 * tem nela, com um atalho para a próxima. Abas com setas do teclado.
 */
export function KnowledgeExplorer({ title, stops, examplesLabel }: KnowledgeExplorerProps) {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const base = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const stop = stops[active]

  const go = (i: number, focus = false) => {
    setActive(i)
    if (focus) tabs.current[i]?.focus()
  }

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    go((active + step + stops.length) % stops.length, true)
  }

  return (
    <figure className={styles.root} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <div className={styles.layout}>
        <div role="tablist" aria-orientation="vertical" className={styles.tabs} onKeyDown={onKey}>
          {stops.map((s, i) => (
            <button
              key={s.label}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              className={styles.tab}
              onClick={() => go(i)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} className={styles.panel}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className={styles.content}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={reduced ? { duration: 0 } : transition.ui}
            >
              <p className={styles.summary}>{stop.summary}</p>
              <p className={styles.examplesLabel}>{examplesLabel}</p>
              <ul role="list" className={styles.examples}>
                {stop.examples.map((ex) => (
                  <li key={ex}>{ex}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          {stop.next && active < stops.length - 1 && (
            <button type="button" className={styles.next} onClick={() => go(active + 1)}>
              {stop.next} <span aria-hidden="true">→</span> <strong>{stops[active + 1].label}</strong>
            </button>
          )}
        </div>
      </div>
    </figure>
  )
}
