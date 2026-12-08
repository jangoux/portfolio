import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { Label } from '../../components/ui/Label'
import { VisuallyHidden } from '../../components/ui/VisuallyHidden'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cellsOf, COLS, SHAPES, type Cell } from './tetrisLogic'
import { useTetris } from './useTetris'
import styles from './TetrisBoard.module.css'

export interface TetrisBoardProps {
  labels: {
    /** Nome acessível do poço, explicando os controles. */
    board: string
    score: string
    lines: string
    next: string
  }
  /** id do texto de ajuda (teclas), para aria-describedby. */
  describedBy?: string
  /** Chamado uma vez, quando a primeira linha fecha. */
  onFirstLine?: () => void
}

const GRAVITY_MS = 650
const KEY_ACTIONS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '] as const

export function TetrisBoard({ labels, describedBy, onFirstLine }: TetrisBoardProps) {
  const reducedMotion = useReducedMotion()
  const game = useTetris({ gravityMs: reducedMotion ? null : GRAVITY_MS })
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const firstLineSent = useRef(false)

  useEffect(() => {
    if (game.lines > 0 && !firstLineSent.current) {
      firstLineSent.current = true
      onFirstLine?.()
    }
  }, [game.lines, onFirstLine])

  // As setas só valem com o poço em foco; Tab sai normalmente.
  const onKeyDown = (e: KeyboardEvent) => {
    if (!(KEY_ACTIONS as readonly string[]).includes(e.key)) return
    e.preventDefault()
    if (e.key === 'ArrowLeft') game.move(-1)
    else if (e.key === 'ArrowRight') game.move(1)
    else if (e.key === 'ArrowUp') game.rotate()
    else if (e.key === 'ArrowDown') game.down()
    else game.drop()
  }

  // Celular: tocar gira, deslizar para os lados move, deslizar para baixo desce.
  const onPointerDown = (e: PointerEvent) => {
    pointer.current = { x: e.clientX, y: e.clientY }
    if (e.pointerType === 'mouse') game.start()
  }

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const from = pointer.current
    pointer.current = null
    if (!from || e.pointerType === 'mouse') return
    const cell = e.currentTarget.clientWidth / COLS
    const dx = e.clientX - from.x
    const dy = e.clientY - from.y
    if (Math.abs(dx) < cell / 2 && Math.abs(dy) < cell / 2) return game.rotate()
    if (Math.abs(dx) > Math.abs(dy)) {
      const steps = Math.round(dx / cell)
      for (let i = 0; i < Math.abs(steps); i++) game.move(Math.sign(steps))
    } else if (dy > cell * 2) {
      game.drop()
    } else if (dy > 0) {
      game.down()
    }
  }

  const active = new Set(cellsOf(game.piece).map(([x, y]) => `${x},${y}`))
  const ghost = new Set(cellsOf(game.ghost).map(([x, y]) => `${x},${y}`))
  const nextShape = SHAPES[game.next].filter((row) => row.some(Boolean))

  const kindAt = (x: number, y: number, cell: Cell) =>
    active.has(`${x},${y}`) ? 'piece' : (cell ?? (ghost.has(`${x},${y}`) ? 'ghost' : 'empty'))

  return (
    <div className={styles.game}>
      <div
        className={styles.well}
        role="application"
        aria-label={labels.board}
        aria-describedby={describedBy}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {game.board.map((row, y) =>
          row.map((cell, x) => <span key={`${x}-${y}`} className={styles.cell} data-kind={kindAt(x, y, cell)} />),
        )}
      </div>

      <div className={styles.panel}>
        <div className={styles.stat}>
          <Label>{labels.score}</Label>
          <span className={styles.number}>{String(game.score).padStart(4, '0')}</span>
        </div>
        <div className={styles.stat}>
          <Label>{labels.lines}</Label>
          <span className={styles.number}>{game.lines}</span>
        </div>
        <div className={styles.stat}>
          <Label>{labels.next}</Label>
          <span
            className={styles.next}
            style={{ gridTemplateColumns: `repeat(${nextShape[0].length}, var(--tetris-preview-cell))` }}
            aria-hidden="true"
          >
            {nextShape.flat().map((v, i) => (
              <span key={i} data-filled={v ? true : undefined} />
            ))}
          </span>
        </div>
      </div>

      <VisuallyHidden>
        <span role="status">{game.lines > 0 ? `${labels.lines}: ${game.lines} · ${labels.score}: ${game.score}` : ''}</span>
      </VisuallyHidden>
    </div>
  )
}
