import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useState, type RefObject } from 'react'
import { useFinePointer } from '../../../hooks/useFinePointer'
import { useFitText } from '../../../hooks/useFitText'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease, spring } from '../../../motion/presets'
import { VisuallyHidden } from '../../ui/VisuallyHidden'
import styles from './GiantName.module.css'

export interface GiantNameProps {
  id: string
  /** Cada palavra numa ponta; o conjunto ocupa a largura toda. */
  words: readonly string[]
  /** Área que escuta o mouse para o parallax (normalmente o hero). */
  area: RefObject<HTMLElement | null>
  /** Avisado quando as letras terminam de subir. */
  onSettled?: () => void
}

const STAGGER = 0.035
const RISE = 0.9
/** Deslocamento máximo das letras no parallax, em px. */
const DEPTHS = [4, 10, 6, 12, 8]

/** Nome em League Gothic na largura toda. As letras sobem de uma máscara uma vez; depois seguem o mouse em profundidades diferentes. */
export function GiantName({ id, words, area, onSettled }: GiantNameProps) {
  const { target, content } = useFitText<HTMLHeadingElement, HTMLSpanElement>()
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const [settled, setSettled] = useState(reduced)
  const total = words.join('').length

  // posição do mouse na área, de −0.5 a 0.5, com mola
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, spring)
  const sy = useSpring(my, spring)

  useEffect(() => {
    const a = area.current
    if (!a || reduced || !fine || !settled) return
    const move = (e: PointerEvent) => {
      const r = a.getBoundingClientRect()
      mx.set((e.clientX - r.left) / r.width - 0.5)
      my.set((e.clientY - r.top) / r.height - 0.5)
    }
    const reset = () => {
      mx.set(0)
      my.set(0)
    }
    a.addEventListener('pointermove', move)
    a.addEventListener('pointerleave', reset)
    return () => {
      a.removeEventListener('pointermove', move)
      a.removeEventListener('pointerleave', reset)
    }
  }, [area, reduced, fine, settled, mx, my])

  useEffect(() => {
    if (reduced) {
      onSettled?.()
      return
    }
    const t = window.setTimeout(() => {
      setSettled(true)
      onSettled?.()
    }, (RISE + total * STAGGER) * 1000)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  let index = 0
  return (
    <h1 id={id} ref={target} className={styles.name}>
      <VisuallyHidden>{words.join(' ')}</VisuallyHidden>
      <span ref={content} className={styles.line} aria-hidden="true">
        {words.map((word) => (
          <span key={word} className={styles.word} data-settled={settled || undefined}>
            {[...word].map((ch) => {
              const i = index++
              return (
                <Letter key={i} char={ch} index={i} depth={DEPTHS[i % DEPTHS.length]} x={sx} y={sy} animateIn={!reduced} />
              )
            })}
          </span>
        ))}
      </span>
    </h1>
  )
}

interface LetterProps {
  char: string
  index: number
  depth: number
  x: MotionValue<number>
  y: MotionValue<number>
  animateIn: boolean
}

function Letter({ char, index, depth, x, y, animateIn }: LetterProps) {
  const px = useTransform(x, (v) => -v * depth * 2)
  const py = useTransform(y, (v) => -v * depth * 2)
  return (
    <motion.span className={styles.slot} style={{ x: px, y: py }}>
      <motion.span
        className={styles.char}
        initial={animateIn ? { y: '105%' } : false}
        animate={{ y: 0 }}
        transition={{ duration: RISE, ease: ease.enter, delay: index * STAGGER }}
      >
        {char}
      </motion.span>
    </motion.span>
  )
}
