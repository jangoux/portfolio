import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease, inViewMargin } from '../../../motion/presets'
import { SegmentedControl } from '../../ui/SegmentedControl'
import styles from './ScreenStack.module.css'

export interface Hotspot {
  /** Posição na imagem, em % da largura e da altura. */
  x: number
  y: number
  label: string
}

export interface StackScreen {
  src: string
  alt: string
  /** Nome curto da tela, na etiqueta e no botão de trazer para frente. */
  name: string
  /** Largura / altura da imagem. */
  ratio: number
  spots: readonly Hotspot[]
}

export interface ScreenStackProps {
  screens: readonly StackScreen[]
  /** Dica manuscrita ao lado do rabisco. */
  hint: string
  /** Dica no celular, onde não há mouse. */
  touchHint?: string
  /** Nome do seletor de telas, para leitores de tela. */
  switchLabel?: string
}

/** Rabisco tracejado que sobe enrolando até a pilha, no estilo da despedida da home. */
const DOODLE = 'M10 150 C40 150 60 120 50 95 C40 70 10 80 20 105 C30 130 80 120 95 85 C108 55 100 30 115 8'
const HEAD = 'M104 14 L116 6 L119 21'

/**
 * Prints empilhados: a tela da frente mostra bolinhas nas features (o texto aparece
 * no hover, no foco ou no toque); a de trás espia ao lado e vem para frente no clique.
 */
export function ScreenStack({ screens, hint, touchHint, switchLabel = 'Escolher a tela' }: ScreenStackProps) {
  const root = useRef<HTMLElement>(null)
  const inView = useInView(root, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced
  const [front, setFront] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const { t } = useTranslation()
  const count = screens[front].spots.length

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const maskId = `stack-${useId().replace(/[^a-z0-9]/gi, '')}`

  const bring = (i: number) => {
    setFront(i)
    setOpen(null)
  }

  return (
    <figure ref={root} className={styles.root} data-wide data-shown={show || undefined}>
      <div className={styles.stack}>
        <div className={styles.switch}>
          <p className={styles.hint}>
            <svg className={styles.doodle} viewBox="0 0 130 160" fill="none" aria-hidden="true">
              <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse" x="-10" y="-10" width="150" height="180">
                  <path d={DOODLE} pathLength={1} className={styles.reveal} />
                </mask>
              </defs>
              <g mask={`url(#${maskId})`}>
                <path d={DOODLE} className={styles.line} />
              </g>
              <path d={HEAD} className={styles.head} />
            </svg>
            <span className={touchHint ? styles.mouseOnly : undefined}>{hint}</span>
            {touchHint && <span className={styles.touchOnly}>{touchHint}</span>}
          </p>
          <SegmentedControl
            label={switchLabel}
            value={front}
            onChange={bring}
            options={screens.map((s, i) => ({ value: i, label: s.name }))}
          />
        </div>
        {screens.map((s, i) => {
          const isFront = i === front
          return (
            <motion.div
              key={s.src}
              className={styles.screen}
              data-front={isFront || undefined}
              data-slot={i === 0 ? 'top' : 'bottom'}
              initial={false}
              animate={isFront && !reduced ? { scale: [0.97, 1.02, 1] } : { scale: 1 }}
              transition={{ duration: 0.35, ease: ease.enter }}
              style={{ zIndex: isFront ? 2 : 1 }}
            >
              <div className={styles.shot} style={{ aspectRatio: String(s.ratio) }}>
                <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
                {isFront ? (
                  s.spots.map((p, j) => (
                    <motion.span
                      key={p.label}
                      className={styles.spot}
                      style={{ left: `${p.x}%`, top: `${p.y}%` }}
                      initial={false}
                      animate={show ? { scale: 1 } : { scale: 0 }}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 500, damping: 13, delay: 0.25 + j * 0.15 }
                      }
                    >
                      <button
                        type="button"
                        className={styles.dot}
                        aria-expanded={open === j}
                        aria-label={p.label}
                        onClick={() => setOpen(open === j ? null : j)}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(j)}
                        onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
                        onFocus={(e) => e.currentTarget.matches(':focus-visible') && setOpen(j)}
                        onBlur={(e) => e.currentTarget.matches(':focus-visible') && setOpen(null)}
                      >
                        {j + 1}
                      </button>
                      {open === j && (
                        <motion.span
                          role="tooltip"
                          className={styles.tip}
                          data-side={p.x > 60 ? 'left' : 'right'}
                          initial={reduced ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.18, ease: ease.enter }}
                        >
                          {p.label}
                        </motion.span>
                      )}
                    </motion.span>
                  ))
                ) : null}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Celular: a bolinha abre uma modal com o detalhe ampliado */}
      {open !== null && screens[front].spots[open] && createPortal(
        <div className={styles.modal} onClick={() => setOpen(null)}>
          <div
            className={styles.sheet}
            role="dialog"
            aria-modal="true"
            aria-label={screens[front].spots[open].label}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.zoom}>
              <div
                className={styles.zoomInner}
                style={
                  {
                    '--x': screens[front].spots[open].x / 100,
                    '--y': screens[front].spots[open].y / 100,
                    '--r': screens[front].ratio,
                  } as CSSProperties
                }
              >
                <img src={screens[front].src} alt="" />
                <span
                  className={styles.zoomDot}
                  style={{ left: `${screens[front].spots[open].x}%`, top: `${screens[front].spots[open].y}%` }}
                >
                  {open + 1}
                </span>
              </div>
            </div>
            <p className={styles.sheetText}>
              <span>{open + 1}</span> {screens[front].spots[open].label}
            </p>
            <div className={styles.sheetNav}>
              <button
                type="button"
                className={styles.sheetArrow}
                aria-label={t('case.screenStack.prev')}
                onClick={() => setOpen((open - 1 + count) % count)}
              >
                ←
              </button>
              <button type="button" className={styles.sheetClose} onClick={() => setOpen(null)}>
                {t('case.screenStack.close')}
              </button>
              <button
                type="button"
                className={styles.sheetArrow}
                aria-label={t('case.screenStack.next')}
                onClick={() => setOpen((open + 1) % count)}
              >
                →
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </figure>
  )
}
