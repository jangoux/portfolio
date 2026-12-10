import { Children, isValidElement, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactElement, type ReactNode } from 'react'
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

  // Celular: pilha de post-its que se arrasta pros lados
  const [mobile, setMobile] = useState(false)
  const [top, setTop] = useState(0)
  const [drag, setDrag] = useState(0)
  const [flying, setFlying] = useState<{ i: number; dir: number } | null>(null)
  const start = useRef<{ x: number; y: number; id: number; locked: boolean | null } | null>(null)
  const n = steps.length

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const on = () => setMobile(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const shift = (dir: number) => {
    if (flying || n < 2) return
    if (dir > 0) {
      // próximo: o de cima sai voando pra esquerda e vai pro fundo
      setFlying({ i: top, dir: -1 })
      window.setTimeout(() => {
        setTop((t) => (t + 1) % n)
        setFlying(null)
      }, 260)
    } else {
      setTop((t) => (t - 1 + n) % n)
    }
  }

  const onDown = (e: PointerEvent) => {
    if (!mobile || flying) return
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId, locked: null }
  }
  const onMove = (e: PointerEvent) => {
    const s = start.current
    if (!s || s.id !== e.pointerId) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (s.locked === null && Math.hypot(dx, dy) > 8) {
      s.locked = Math.abs(dx) > Math.abs(dy)
      if (s.locked) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }
    if (s.locked) setDrag(dx)
  }
  const onUp = () => {
    const s = start.current
    start.current = null
    if (!s?.locked) return
    const dx = drag
    setDrag(0)
    if (dx < -70) shift(1)
    else if (dx > 70) shift(-1)
  }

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

      <div className={styles.cards} data-deck={mobile || undefined}>
        {steps.map((s, i) => {
          const tone = s.props.tone ?? TONES[i % TONES.length]
          const pos = (i - top + n) % n
          const isTop = mobile && pos === 0
          const deckStyle = mobile
            ? {
                '--pos': pos,
                zIndex: flying?.i === i ? n + 1 : n - pos,
                ...(isTop && drag ? { translate: `${drag}px 0`, rotate: `${drag / 20}deg`, transition: 'none' } : {}),
                ...(flying?.i === i ? { translate: `${flying.dir * 130}% 0`, rotate: `${flying.dir * 18}deg` } : {}),
              }
            : {}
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
              aria-hidden={mobile && !isTop ? true : undefined}
              data-pos={mobile ? pos : undefined}
              style={{ '--i': i, ...deckStyle } as CSSProperties}
              onPointerDown={isTop ? onDown : undefined}
              onPointerMove={isTop ? onMove : undefined}
              onPointerUp={isTop ? onUp : undefined}
              onPointerCancel={isTop ? onUp : undefined}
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
                  loading={mobile ? "eager" : "lazy"}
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
              {mobile && (
                <div className={styles.scribble} aria-hidden="true">
                  <svg viewBox="0 0 40 200" preserveAspectRatio="none">
                    <path
                      vectorEffect="non-scaling-stroke"
                      d="M20 4 C 36 18, 4 30, 20 46 S 36 74, 20 88 S 4 116, 20 130 S 36 158, 20 172 S 10 192, 22 196"
                    />
                  </svg>
                </div>
              )}
            </article>
          )
        })}
      </div>

      {mobile && n > 1 && (
        <div className={styles.deckNav}>
          <button type="button" className={styles.deckArrow} onClick={() => shift(-1)} aria-label={t('case.discovery.prev')}>
            ←
          </button>
          <div className={styles.deckInfo}>
            <span className={styles.dots} aria-hidden="true">
              {steps.map((s, i) => (
                <span key={s.props.title} data-on={i === top || undefined} />
              ))}
            </span>
            <span className={styles.hint} aria-live="polite">
              {t('case.discovery.swipeHint')} · {top + 1}/{n}
            </span>
          </div>
          <button type="button" className={styles.deckArrow} onClick={() => shift(1)} aria-label={t('case.discovery.next')}>
            →
          </button>
        </div>
      )}
    </section>
  )
}
