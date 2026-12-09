import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './ProductCollage.module.css'

export interface CollagePiece {
  id: string
  node: ReactNode
  /** Posição e largura em % do bloco. */
  x: number
  y: number
  width: number
  rotate?: number
  /** 0 a 1: quanto a peça reage ao mouse e à rolagem (perto = mais). */
  depth: number
}

export interface ProductCollageProps {
  pieces: readonly CollagePiece[]
}

interface PieceProps {
  piece: CollagePiece
  index: number
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
  scroll: MotionValue<number>
  still: boolean
}

function Piece({ piece, index, pointerX, pointerY, scroll, still }: PieceProps) {
  const x = useTransform(pointerX, (v) => v * piece.depth * 48)
  const yPointer = useTransform(pointerY, (v) => v * piece.depth * 32)
  const yScroll = useTransform(scroll, [0, 1], [0, piece.depth * -160])
  const y = useTransform(() => yPointer.get() + yScroll.get())

  return (
    <motion.div
      className={styles.piece}
      style={{
        '--piece-x': `${piece.x}%`,
        '--piece-y': `${piece.y}%`,
        '--piece-width': `${piece.width}%`,
        '--piece-rotate': `${piece.rotate ?? 0}deg`,
        ...(still ? {} : { x, y }),
      } as unknown as React.CSSProperties}
      initial={still ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.08 * index, ease: [0.16, 1, 0.3, 1] }}
    >
      {piece.node}
    </motion.div>
  )
}

/**
 * Colagem de telas e artefatos de produto que ocupa o fundo do hero.
 * Reage ao mouse (paralaxe) e à rolagem; parada com prefers-reduced-motion.
 * Decorativa: o texto alternativo fica com quem usa.
 */
export function ProductCollage({ pieces }: ProductCollageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 60, damping: 20 })
  const pointerY = useSpring(rawY, { stiffness: 60, damping: 20 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  useEffect(() => {
    if (still) return
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5)
      rawY.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [still, rawX, rawY])

  return (
    <div ref={ref} className={styles.collage} aria-hidden="true">
      <div className={styles.stage}>
        {pieces.map((p, i) => (
          <Piece key={p.id} piece={p} index={i} pointerX={pointerX} pointerY={pointerY} scroll={scrollYProgress} still={still} />
        ))}
      </div>
    </div>
  )
}
