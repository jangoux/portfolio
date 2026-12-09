import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CountUp } from '../../motion/CountUp'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease } from '../../../motion/presets'
import styles from './BigNumbers.module.css'

type Tone = 'rose' | 'mint' | 'peach' | 'sky'

export interface BigNumber {
  value: number
  suffix?: string
  /** Casas decimais (15,5 → 1). */
  decimals?: number
  /** Uma linha curta embaixo do número. */
  label: string
  /** O resto da história, no balão que abre no clique. */
  detail: string
  tone?: Tone
}

export interface BigNumbersProps {
  items: readonly BigNumber[]
  /** Texto do botão de mais informações. */
  moreLabel?: string
}

const TONES: Tone[] = ['sky', 'rose', 'mint', 'peach']

/** Números grandes em cards; o botão "+" abre um balão com o contexto de cada um. */
export function BigNumbers({ items, moreLabel = 'Mais sobre este número' }: BigNumbersProps) {
  const [open, setOpen] = useState<number | null>(null)
  const root = useRef<HTMLUListElement>(null)
  const reduced = useReducedMotion()

  // Fecha ao clicar fora ou apertar Esc
  useEffect(() => {
    if (open === null) return
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <ul ref={root} role="list" className={styles.grid} data-wide>
      {items.map((it, i) => {
        const isOpen = open === i
        const id = `bignum-${i}`
        return (
          <li key={it.label} className={styles.card} data-tone={it.tone ?? TONES[i % TONES.length]}>
            <p className={styles.value}>
              <CountUp
                value={it.value}
                suffix={it.suffix}
                format={{ minimumFractionDigits: it.decimals ?? 0, maximumFractionDigits: it.decimals ?? 0 }}
                delay={i * 0.12}
              />
            </p>
            <p className={styles.label}>{it.label}</p>
            <button
              type="button"
              className={styles.more}
              aria-expanded={isOpen}
              aria-controls={id}
              aria-label={moreLabel}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span aria-hidden="true">+</span>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.p
                  id={id}
                  className={styles.tip}
                  initial={reduced ? false : { opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  transition={{ duration: 0.2, ease: ease.enter }}
                >
                  {it.detail}
                </motion.p>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
