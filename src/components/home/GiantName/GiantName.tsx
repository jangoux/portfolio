import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFitText } from '../../../hooks/useFitText'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease } from '../../../motion/presets'
import { VisuallyHidden } from '../../ui/VisuallyHidden'
import styles from './GiantName.module.css'

export interface GiantNameProps {
  id: string
  /** Cada palavra numa ponta; o conjunto ocupa a largura toda. */
  words: readonly string[]
  /** Avisado quando as letras terminam de subir. */
  onSettled?: () => void
  /** Trecho da última palavra que muda de cor no hover (ex.: "UX" de Jangoux). */
  highlight?: string
}

const STAGGER = 0.035
const RISE = 0.9

/** Nome em League Gothic na largura toda. As letras sobem de uma máscara uma vez; depois ficam paradas. */
export function GiantName({ id, words, onSettled, highlight }: GiantNameProps) {
  const { target, content } = useFitText<HTMLHeadingElement, HTMLSpanElement>()
  const reduced = useReducedMotion()
  const [settled, setSettled] = useState(reduced)
  const total = words.join('').length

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

  // posições (no nome todo) das letras do trecho destacado, procurado na última palavra
  const marked = new Set<number>()
  if (highlight) {
    const last = words[words.length - 1]
    const at = last.toUpperCase().lastIndexOf(highlight.toUpperCase())
    const offset = total - last.length
    if (at >= 0) for (let k = 0; k < highlight.length; k++) marked.add(offset + at + k)
  }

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
                <Letter
                  key={i}
                  char={ch}
                  index={i}
                  animateIn={!reduced}
                  highlight={marked.has(i)}
                />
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
  animateIn: boolean
  highlight: boolean
}

function Letter({ char, index, animateIn, highlight }: LetterProps) {
  return (
    <motion.span
      className={styles.char}
      data-lit={highlight || undefined}
      initial={animateIn ? { y: '105%' } : false}
      animate={{ y: 0 }}
      transition={{ duration: RISE, ease: ease.enter, delay: index * STAGGER }}
    >
      {char}
    </motion.span>
  )
}
