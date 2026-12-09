import { animate, motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { duration, ease, inViewMargin, transition } from '../../motion/presets'
import styles from './AgentReadinessMeter.module.css'

export interface AgentReadinessMeterProps {
  /** Título curto acima do medidor. */
  title: string
  /** Nota da primeira medição (0–100). */
  from: number
  /** Nota depois dos ajustes (0–100). */
  to: number
  /** Rótulos das duas medições, ex.: "Primeira medição". */
  fromLabel: string
  toLabel: string
  /** Texto do valor final, ex.: "80%+". */
  toText: string
  /** Ajustes que levaram a nota para cima, na ordem em que aparecem. */
  steps: string[]
}

/**
 * Medidor de legibilidade para agentes: na primeira vez em tela, a barra sai da
 * primeira nota e sobe até a final, enquanto os ajustes entram um a um.
 * Com prefers-reduced-motion, mostra o estado final direto.
 */
export function AgentReadinessMeter({ title, from, to, fromLabel, toLabel, toText, steps }: AgentReadinessMeterProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(from)
  const fillTime = duration.reveal * 2

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(from, to, { duration: fillTime, delay: duration.ui, ease: ease.enter, onUpdate: setValue })
    return () => controls.stop()
  }, [inView, reduced, from, to, fillTime])

  const shown = reduced ? to : value
  const finished = reduced || shown >= to

  return (
    <figure ref={ref} className={styles.meter}>
      <figcaption className={styles.title}>{title}</figcaption>

      <div className={styles.readout} aria-hidden="true">
        <span className={styles.number}>{finished ? toText : `${Math.round(shown)}%`}</span>
      </div>

      <div
        className={styles.track}
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={to}
        aria-valuetext={`${fromLabel}: ${from}%. ${toLabel}: ${toText}.`}
        aria-label={title}
      >
        <div className={styles.fill} style={{ width: `${shown}%` }} />
        <span className={styles.mark} style={{ left: `${from}%` }} />
      </div>
      <div className={styles.scale} aria-hidden="true">
        <span style={{ left: `${from}%` }}>{`${fromLabel} · ${from}%`}</span>
        <span className={styles.scaleEnd} style={{ left: `${to}%` }} data-visible={finished || undefined}>{`${toLabel} · ${toText}`}</span>
      </div>

      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <motion.li
            key={step}
            className={styles.step}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={inView || reduced ? { opacity: 1, x: 0 } : undefined}
            transition={{ ...transition.enter, delay: reduced ? 0 : duration.ui + ((i + 1) * fillTime) / (steps.length + 1) }}
          >
            {step}
          </motion.li>
        ))}
      </ol>
    </figure>
  )
}
