import { animate, motion, useInView } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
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
  steps?: string[]
  /** Colunas verticais com o texto ao lado (os ajustes vão no texto). */
  vertical?: boolean
  /** Texto ao lado das colunas, no modo vertical. */
  children?: ReactNode
}

/**
 * Medidor de legibilidade para agentes: na primeira vez em tela, a barra sai da
 * primeira nota e sobe até a final, enquanto os ajustes entram um a um.
 * Com prefers-reduced-motion, mostra o estado final direto.
 */
export function AgentReadinessMeter({ title, from, to, fromLabel, toLabel, toText, steps = [], vertical, children }: AgentReadinessMeterProps) {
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

  if (vertical) {
    return (
      <figure ref={ref} className={styles.split} data-wide>
        <div className={styles.columnsBox}>
          <figcaption className={styles.title}>{title}</figcaption>
          <dl className={styles.columns} aria-label={`${fromLabel}: ${from}%. ${toLabel}: ${toText}.`}>
            <div className={styles.column}>
              <dd className={styles.colValue}>{from}%</dd>
              <dd className={styles.colTrack}>
                <span className={styles.fillBefore} style={{ height: `${from}%` }} />
              </dd>
              <dt className={styles.label}>{fromLabel}</dt>
            </div>
            <div className={styles.column}>
              <dd className={`${styles.colValue} ${styles.valueAfter}`}>{finished ? toText : `${Math.round(shown)}%`}</dd>
              <dd className={styles.colTrack}>
                <span className={styles.fill} style={{ height: `${shown}%` }} />
              </dd>
              <dt className={styles.label}>{toLabel}</dt>
            </div>
          </dl>
        </div>
        <div className={styles.splitText}>{children}</div>
      </figure>
    )
  }

  return (
    <figure ref={ref} className={styles.meter}>
      <figcaption className={styles.title}>{title}</figcaption>

      <dl className={styles.rows} aria-label={`${fromLabel}: ${from}%. ${toLabel}: ${toText}.`}>
        <div className={styles.row}>
          <dt className={styles.label}>{fromLabel}</dt>
          <dd className={styles.bar}>
            <span className={styles.track}>
              <span className={styles.fillBefore} style={{ width: `${from}%` }} />
            </span>
            <span className={styles.value}>{from}%</span>
          </dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>{toLabel}</dt>
          <dd className={styles.bar}>
            <span className={styles.track}>
              <span className={styles.fill} style={{ width: `${shown}%` }} />
            </span>
            <span className={`${styles.value} ${styles.valueAfter}`}>{finished ? toText : `${Math.round(shown)}%`}</span>
          </dd>
        </div>
      </dl>

      {steps.length > 0 && <ol className={styles.steps}>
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
      </ol>}
    </figure>
  )
}
