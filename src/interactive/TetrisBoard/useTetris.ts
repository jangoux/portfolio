import { useCallback, useEffect, useReducer } from 'react'
import {
  collides,
  dropPosition,
  initialBoard,
  initialPiece,
  LINE_POINTS,
  lock,
  randomPiece,
  spawn,
  tryRotate,
  type Board,
  type Piece,
  type PieceName,
} from './tetrisLogic'

export interface TetrisState {
  board: Board
  piece: Piece
  next: PieceName
  score: number
  lines: number
  /** A peça só cai depois da primeira interação. */
  started: boolean
}

type Action =
  | { type: 'start' }
  | { type: 'move'; dx: number }
  | { type: 'rotate' }
  | { type: 'down' }
  | { type: 'drop' }
  | { type: 'tick' }

function initial(): TetrisState {
  return { board: initialBoard(), piece: initialPiece(), next: 'T', score: 0, lines: 0, started: false }
}

/** Fixa a peça, soma pontos e traz a próxima. Se não couber, recomeça com o 404 montado. */
function settle(state: TetrisState, piece: Piece): TetrisState {
  const { board, cleared } = lock(state.board, piece)
  const incoming = spawn(state.next)
  const score = state.score + LINE_POINTS[cleared]
  const lines = state.lines + cleared
  if (collides(board, incoming)) {
    return { ...initial(), started: true, score, lines }
  }
  return { ...state, board, piece: incoming, next: randomPiece(), score, lines }
}

function reducer(state: TetrisState, action: Action): TetrisState {
  const started = { ...state, started: true }
  switch (action.type) {
    case 'start':
      return started
    case 'move': {
      const piece = { ...state.piece, x: state.piece.x + action.dx }
      return collides(state.board, piece) ? started : { ...started, piece }
    }
    case 'rotate':
      return { ...started, piece: tryRotate(state.board, state.piece) }
    case 'down':
    case 'tick': {
      const piece = { ...state.piece, y: state.piece.y + 1 }
      return collides(state.board, piece) ? settle(started, state.piece) : { ...started, piece }
    }
    case 'drop':
      return settle(started, dropPosition(state.board, state.piece))
  }
}

export interface UseTetrisOptions {
  /** Intervalo da queda automática. `null` desliga (prefers-reduced-motion). */
  gravityMs: number | null
}

export function useTetris({ gravityMs }: UseTetrisOptions) {
  const [state, dispatch] = useReducer(reducer, undefined, initial)

  useEffect(() => {
    if (!state.started || gravityMs === null) return
    const id = window.setInterval(() => dispatch({ type: 'tick' }), gravityMs)
    return () => window.clearInterval(id)
  }, [state.started, gravityMs])

  const ghost = dropPosition(state.board, state.piece)

  return {
    ...state,
    ghost,
    start: useCallback(() => dispatch({ type: 'start' }), []),
    move: useCallback((dx: number) => dispatch({ type: 'move', dx }), []),
    rotate: useCallback(() => dispatch({ type: 'rotate' }), []),
    down: useCallback(() => dispatch({ type: 'down' }), []),
    drop: useCallback(() => dispatch({ type: 'drop' }), []),
  }
}
