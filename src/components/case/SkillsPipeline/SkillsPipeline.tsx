import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { inViewMargin, transition } from '../../../motion/presets'
import styles from './SkillsPipeline.module.css'

export interface PipelineStep {
  /** Quem faz, ex.: "Dev ou agente". */
  who: string
  /** Skill usada, ex.: "angular-frontend". */
  skill?: string
  /** O que essa etapa confere. */
  checks: readonly string[]
  /** Etapa automática (máquina) em vez de pessoa/agente. */
  auto?: boolean
}

export interface SkillsPipelineProps {
  title: string
  steps: readonly PipelineStep[]
  /** Skills de apoio, fora da esteira principal. */
  extras?: readonly { skill: string; text: string }[]
  extrasTitle?: string
}

/** Esteira de uma contribuição: cada etapa com quem faz, a skill e o que confere. */
export function SkillsPipeline({ title, steps, extras, extrasTitle }: SkillsPipelineProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced

  return (
    <figure ref={ref} className={styles.root} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <motion.li
            key={s.who}
            className={styles.step}
            data-auto={s.auto || undefined}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ ...transition.enter, delay: reduced ? 0 : i * 0.1 }}
          >
            <span className={styles.index}>{i + 1}</span>
            <span className={styles.who}>{s.who}</span>
            {s.skill && <code className={styles.skill}>{s.skill}</code>}
            <ul role="list" className={styles.checks}>
              {s.checks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
      {extras && (
        <div className={styles.extras}>
          {extrasTitle && <p className={styles.extrasTitle}>{extrasTitle}</p>}
          <ul role="list" className={styles.extrasList}>
            {extras.map((e) => (
              <li key={e.skill}>
                <code className={styles.skill}>{e.skill}</code>
                <span>{e.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  )
}
