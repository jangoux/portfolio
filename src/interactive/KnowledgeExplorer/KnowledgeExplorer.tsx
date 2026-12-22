import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { inViewMargin, transition } from '../../motion/presets'
import styles from './KnowledgeExplorer.module.css'

export interface KnowledgeStop {
  /** Nome da parada, ex.: "CLAUDE.md". */
  label: string
  /** O que é, em uma frase. */
  summary: string
  /** Exemplos concretos do que tem ali. */
  examples?: readonly string[]
  /** Sequências passo a passo, ex.: pedido → ferramenta → fonte → resposta. */
  flows?: readonly (readonly string[])[]
  /** Rótulos das colunas das sequências. */
  flowLabels?: readonly string[]
}

export interface KnowledgeExplorerProps {
  title: string
  stops: readonly KnowledgeStop[]
  /** Quem se apoia em quem: [de, para, verbo], por índice das paradas. Ex.: [5, 2, "lê"]. */
  links?: readonly (readonly [number, number, string])[]
}

/**
 * Paradas da knowledge numa timeline vertical: cada parada com o que é, exemplos do que tem
 * nela e em quais outras ela se apoia. Entram uma a uma, uma vez.
 */
export function KnowledgeExplorer({ title, stops, links = [] }: KnowledgeExplorerProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced

  return (
    <figure ref={ref} className={styles.root}>
      <figcaption className={styles.title}>{title}</figcaption>
      <ol className={styles.timeline}>
        {stops.map((s, i) => {
          const leans = links.filter(([from]) => from === i)
          return (
            <motion.li
              key={s.label}
              className={styles.stop}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={show ? { opacity: 1, y: 0 } : undefined}
              transition={{ ...transition.enter, delay: reduced ? 0 : i * 0.08 }}
            >
              <span className={styles.name}>{s.label}</span>
              <p className={styles.summary}>{s.summary}</p>
              {s.examples && (
                <ul role="list" className={styles.examples}>
                  {s.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              )}
              {s.flows && (
                <div className={styles.flows}>
                  {s.flowLabels && (
                    <div className={styles.flowHead} aria-hidden="true">
                      {s.flowLabels.map((l) => (
                        <span key={l}>{l}</span>
                      ))}
                    </div>
                  )}
                  {s.flows.map((f) => (
                    <ol key={f.join()} className={styles.flow}>
                      {f.map((step, j) => (
                        <li key={step} data-last={j === f.length - 1 || undefined}>
                          {s.flowLabels && <span className={styles.srOnly}>{s.flowLabels[j]}: </span>}
                          {step}
                        </li>
                      ))}
                    </ol>
                  ))}
                </div>
              )}
              {leans.length > 0 && (
                <p className={styles.leans}>
                  {leans.map(([, to, verb]) => `${verb} ${stops[to].label}`).join(' · ')}
                </p>
              )}
            </motion.li>
          )
        })}
      </ol>
    </figure>
  )
}
