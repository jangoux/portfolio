import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease, inViewMargin } from '../../../motion/presets'
import styles from './PatternBars.module.css'

/** Quantidade de apps: número exato ou faixa [mín, máx]. */
export type Count = number | readonly [number, number]

export interface Pattern {
  name: string
  group: string
  a: Count
  b?: Count
  /** Texto no lugar das barras, quando o dado não cabe nelas. */
  note?: string
}

export interface PatternBarsProps {
  title: string
  /** Nome e total de cada série, ex.: Intranet, 40. */
  seriesA: { label: string; total: number }
  seriesB?: { label: string; total: number }
  patterns: readonly Pattern[]
  footnote?: string
}

const range = (c: Count) => (typeof c === 'number' ? [c, c] : c)
const text = (c: Count) => (typeof c === 'number' ? `${c}` : `${c[0]}–${c[1]}`)

/**
 * Padrões encontrados nas aplicações: duas barras por padrão, a parcela de cada grupo
 * de aplicações. Faixas aproximadas aparecem como um trecho mais claro no fim da barra.
 */
export function PatternBars({ title, seriesA, seriesB, patterns, footnote }: PatternBarsProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced
  const groups = [...new Set(patterns.map((p) => p.group))]

  const bar = (c: Count, total: number, tone: 'a' | 'b', delay: number, label: string) => {
    const [min, max] = range(c)
    return (
      <div className={styles.bar}>
        <span className={styles.track} aria-hidden="true">
          <motion.span
            className={styles.fill}
            data-tone={tone}
            style={{ width: `${(max / total) * 100}%`, transformOrigin: 'left' }}
            initial={reduced ? false : { scaleX: 0 }}
            animate={show ? { scaleX: 1 } : undefined}
            transition={{ duration: 0.6, ease: ease.enter, delay }}
          >
            {max > min && <span className={styles.range} style={{ width: `${((max - min) / max) * 100}%` }} />}
          </motion.span>
        </span>
        <span className={styles.value}>
          {text(c)}
          <span className={styles.total}> de {total}</span>
          <span className={styles.srOnly}> {label}</span>
        </span>
      </div>
    )
  }

  let row = 0
  return (
    <figure ref={ref} className={styles.chart} data-wide>
      <figcaption className={styles.head}>
        <span className={styles.title}>{title}</span>
        {seriesB && (
          <span className={styles.legend}>
            <span data-tone="a">{seriesA.label}</span>
            <span data-tone="b">{seriesB.label}</span>
          </span>
        )}
      </figcaption>

      {groups.map((g) => (
        <section key={g} className={styles.group}>
          {g && <h4 className={styles.groupTitle}>{g}</h4>}
          <ol className={styles.list}>
            {patterns
              .filter((p) => p.group === g)
              .map((p) => {
                const delay = reduced ? 0 : 0.04 * row++
                return (
                  <li key={p.name} className={styles.row}>
                    <span className={styles.name}>{p.name}</span>
                    {p.note ? (
                      <span className={styles.note}>{p.note}</span>
                    ) : (
                      <span className={styles.bars}>
                        {bar(p.a, seriesA.total, 'a', delay, seriesA.label)}
                        {p.b !== undefined && seriesB && bar(p.b, seriesB.total, 'b', delay + 0.05, seriesB.label)}
                      </span>
                    )}
                  </li>
                )
              })}
          </ol>
        </section>
      ))}

      {footnote && <p className={styles.footnote}>{footnote}</p>}
    </figure>
  )
}
