import { useId, useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { inViewMargin } from '../../../motion/presets'
import styles from './SkillsFlow.module.css'

export interface SkillsFlowProps {
  title: string
  /** O que cada skill sabe, mostrado embaixo do fluxo. */
  legend: readonly { skill: string; role: string; text: string }[]
  /** Título acima da legenda dos papéis. */
  legendTitle?: string
  /** Descrição do fluxo para leitor de tela. */
  description: string
}

type Box = { x: number; y: number; w: number; h: number; title: string; sub?: string; kind: 'person' | 'auto' | 'pill' | 'source' }

const BOXES: Box[] = [
  { x: 150, y: 16, w: 610, h: 60, title: 'Knowledge do design system', sub: 'regras · padrões · contratos · MCP', kind: 'source' },
  { x: 16, y: 214, w: 104, h: 46, title: 'Tarefa', kind: 'pill' },
  { x: 180, y: 136, w: 180, h: 76, title: 'Dev de DS', sub: 'angular-design-system', kind: 'person' },
  { x: 180, y: 262, w: 180, h: 76, title: 'Dev de front', sub: 'angular-frontend', kind: 'person' },
  { x: 420, y: 199, w: 170, h: 76, title: 'Tech lead', sub: 'angular-tech-lead', kind: 'person' },
  { x: 640, y: 199, w: 150, h: 76, title: 'QA', sub: 'angular-qa', kind: 'person' },
  { x: 950, y: 207, w: 196, h: 60, title: 'Build e Storybook', sub: 'automático', kind: 'auto' },
  { x: 950, y: 307, w: 196, h: 60, title: 'Sonar', sub: 'automático', kind: 'auto' },
  { x: 998, y: 410, w: 100, h: 44, title: 'Merge', kind: 'pill' },
]

/** Setas do fluxo principal. */
const FLOW = [
  'M120 230 C150 230 150 174 180 174',
  'M120 244 C150 244 150 300 180 300',
  'M360 174 C390 174 390 228 420 228',
  'M360 300 C390 300 390 246 420 246',
  'M590 237 H640',
  'M790 237 H818',
  'M914 237 H950',
  'M1048 267 V307',
  'M1048 367 V410',
]

/** Volta quando a revisão não passa. */
const BACK = 'M866 285 V420 H270 V338'

/** A knowledge alimenta cada skill. */
const FEEDS = ['M270 76 V136', 'M166 76 V300 H180', 'M505 76 V199', 'M715 76 V199']

/**
 * Fluxo das skills, no estilo de user flow: da tarefa ao merge, com a knowledge
 * alimentando cada papel e a volta quando a revisão não passa. As linhas se desenham uma vez.
 */
export function SkillsFlow({ title, legend, legendTitle, description }: SkillsFlowProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced
  const id = useId().replace(/:/g, '')

  const draw = (delay: number) => ({
    initial: reduced ? false : { pathLength: 0 },
    animate: show ? { pathLength: 1 } : undefined,
    transition: reduced ? { duration: 0 } : { duration: 0.5, ease: 'easeOut' as const, delay },
  })

  return (
    <figure ref={ref} className={styles.root} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <div className={styles.scroll}>
        <svg className={styles.svg} viewBox="0 0 1160 470" role="img" aria-label={description}>
          <defs>
            <marker id={`a${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" className={styles.head} />
            </marker>
            <marker id={`f${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" className={styles.feedHead} />
            </marker>
          </defs>

          {FEEDS.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              className={styles.feed}
              markerEnd={`url(#f${id})`}
              initial={reduced ? false : { opacity: 0 }}
              animate={show ? { opacity: 1 } : undefined}
              transition={reduced ? { duration: 0 } : { duration: 0.4, delay: 0.1 + i * 0.08 }}
            />
          ))}
          {FLOW.map((d, i) => (
            <motion.path key={d} d={d} className={styles.line} markerEnd={`url(#a${id})`} {...draw(0.4 + i * 0.1)} />
          ))}
          <motion.path d={BACK} className={styles.back} markerEnd={`url(#a${id})`} {...draw(1.4)} />

          {BOXES.map((b) => (
            <g key={b.title} className={styles.box} data-kind={b.kind}>
              {b.kind === 'person' && <rect x={b.x + 5} y={b.y + 5} width={b.w} height={b.h} rx="12" className={styles.shadow} />}
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.kind === 'pill' ? b.h / 2 : 12} />
              <text x={b.x + b.w / 2} y={b.y + (b.sub ? b.h / 2 - 4 : b.h / 2 + 6)} textAnchor="middle" className={styles.label}>
                {b.title}
              </text>
              {b.sub && (
                <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 18} textAnchor="middle" className={styles.sub}>
                  {b.sub}
                </text>
              )}
            </g>
          ))}

          {/* Decisão */}
          <g className={styles.decision}>
            <path d="M866 189 L914 237 L866 285 L818 237 Z" />
            <text x="866" y="243" textAnchor="middle" className={styles.label}>
              Passou?
            </text>
          </g>
          <text x="916" y="218" className={styles.tag}>
            sim
          </text>
          <text x="560" y="412" textAnchor="middle" className={styles.tag}>
            não: volta para quem construiu
          </text>
        </svg>
      </div>

      {legendTitle && <p className={styles.legendTitle}>{legendTitle}</p>}
      <dl className={styles.legend}>
        {legend.map((l) => (
          <div key={l.skill} className={styles.legendItem}>
            <dt>
              {l.role} <span>{l.skill}</span>
            </dt>
            <dd>{l.text}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}
