import { Children, isValidElement, useEffect, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './DiscoverySteps.module.css'

type Tone = 'rose' | 'mint' | 'peach' | 'sky'

export interface DiscoveryStepProps {
  title: string
  /** Frase curta que aparece na coluna fixa. */
  summary: string
  /** Número grande no topo do card. */
  stat?: string
  statLabel?: string
  tone?: Tone
  goal: string
  done: string
  result: string
  /** Foto do processo, opcional, entre o número e os fatos. */
  image?: string
  imageAlt?: string
}

/** Marcador: só carrega as props. Quem desenha é o DiscoverySteps. */
export function DiscoveryStep(props: DiscoveryStepProps) {
  void props
  return null
}

const TONES: Tone[] = ['rose', 'mint', 'peach', 'sky']

/**
 * Etapas fixas à esquerda e cards coloridos rolando à direita, como no portfólio antigo.
 * A etapa ativa é a do card que passou do meio da tela. Clicar numa etapa leva ao card.
 */
export function DiscoverySteps({ children }: { children: ReactNode }) {
  const { t } = useTranslation()
  const steps = Children.toArray(children).filter(
    (c): c is ReactElement<DiscoveryStepProps> => isValidElement(c) && c.type === DiscoveryStep,
  )
  const cards = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.5
      let idx = 0
      cards.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) idx = i
      })
      setActive(idx)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const go = (i: number) => {
    const el = cards.current[i]
    if (!el) return
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.2,
      behavior: 'smooth',
    })
  }

  return (
    <section className={styles.root} data-wide>
      <ol role="list" className={styles.steps}>
        {steps.map((s, i) => {
          const tone = s.props.tone ?? TONES[i % TONES.length]
          return (
            <li key={s.props.title} className={styles.step} data-active={i === active || undefined} data-tone={tone}>
              <button
                type="button"
                className={styles.stepButton}
                onClick={() => go(i)}
                aria-current={i === active ? 'step' : undefined}
              >
                <span className={styles.stepNumber}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.stepTitle}>{s.props.title}</span>
                <span className={styles.stepSummary}>{s.props.summary}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className={styles.cards}>
        {steps.map((s, i) => {
          const tone = s.props.tone ?? TONES[i % TONES.length]
          return (
            <article
              key={s.props.title}
              ref={(el) => {
                cards.current[i] = el
              }}
              className={styles.card}
              data-tone={tone}
              data-photo={s.props.image ? '' : undefined}
              aria-label={s.props.title}
              style={{ '--i': i } as CSSProperties}
            >
              <span className={styles.tape} aria-hidden="true" />
              <header className={styles.cardHead}>
                <p className={styles.cardTitle}>
                  <span>{String(i + 1).padStart(2, '0')}</span> {s.props.title}
                </p>
                {s.props.stat && (
                  <p className={styles.stat}>
                    <span className={styles.statValue}>{s.props.stat}</span>
                    {s.props.statLabel && <span className={styles.statLabel}>{s.props.statLabel}</span>}
                  </p>
                )}
              </header>
              {s.props.image && (
                <img
                  className={styles.photo}
                  src={s.props.image}
                  alt={s.props.imageAlt ?? ''}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <dl className={styles.facts}>
                {(
                  [
                    ['goal', s.props.goal],
                    ['done', s.props.done],
                    ['result', s.props.result],
                  ] as const
                ).map(([key, value]) => (
                  <div key={key} className={styles.fact}>
                    <dt>{t(`case.discovery.${key}`)}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          )
        })}
      </div>
    </section>
  )
}
