/**
 * Regras puras do mini Tetris (sem React): poço, peças, colisão, linhas.
 * Poço de 12 × 16. O 404 já vem montado e as duas linhas de base só esperam a coluna 11.
 */
export const COLS = 12
export const ROWS = 16

/** `ink` = blocos do 404, `base` = linhas de baixo, `piece` = peças do visitante. */
export type CellKind = 'ink' | 'base' | 'piece'
export type Cell = CellKind | null
export type Board = Cell[][]
export type Shape = number[][]
export type PieceName = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L'

export interface Piece {
  name: PieceName
  shape: Shape
  x: number
  y: number
}

export const SHAPES: Record<PieceName, Shape> = {
  I: [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ],
  O: [
    [1, 1],
    [1, 1],
  ],
  T: [
    [1, 1, 1],
    [0, 1, 0],
    [0, 0, 0],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0],
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ],
}

const NAMES = Object.keys(SHAPES) as PieceName[]
export const randomPiece = (): PieceName => NAMES[Math.floor(Math.random() * NAMES.length)]

/** O número 404 em blocos (linhas 9 a 13), colunas ocupadas por linha. */
const DIGITS_404: Record<number, number[]> = {
  9: [0, 2, 4, 5, 6, 8, 10],
  10: [0, 2, 4, 6, 8, 10],
  11: [0, 1, 2, 4, 6, 8, 9, 10],
  12: [2, 4, 6, 10],
  13: [2, 4, 5, 6, 10],
}

export function emptyBoard(): Board {
  return Array.from({ length: ROWS }, () => Array<Cell>(COLS).fill(null))
}

export function initialBoard(): Board {
  const board = emptyBoard()
  for (const [row, cols] of Object.entries(DIGITS_404)) {
    for (const c of cols) board[Number(row)][c] = 'ink'
  }
  for (const row of [ROWS - 2, ROWS - 1]) {
    for (let c = 0; c < COLS - 1; c++) board[row][c] = 'base'
  }
  return board
}

export function rotate(shape: Shape): Shape {
  const n = shape.length
  return shape.map((row, y) => row.map((_, x) => shape[n - 1 - x][y]))
}

/** Primeira peça: I em pé, alinhada à coluna 11 (a que falta). */
export function initialPiece(): Piece {
  const shape = rotate(SHAPES.I) // em pé na coluna 2 da matriz
  return { name: 'I', shape, x: COLS - 1 - 2, y: 3 }
}

export function spawn(name: PieceName): Piece {
  const shape = SHAPES[name]
  return { name, shape, x: Math.floor((COLS - shape.length) / 2), y: 0 }
}

export function cellsOf(piece: Piece): [number, number][] {
  const cells: [number, number][] = []
  piece.shape.forEach((row, dy) =>
    row.forEach((v, dx) => {
      if (v) cells.push([piece.x + dx, piece.y + dy])
    }),
  )
  return cells
}

export function collides(board: Board, piece: Piece): boolean {
  return cellsOf(piece).some(
    ([x, y]) => x < 0 || x >= COLS || y >= ROWS || (y >= 0 && board[y][x] !== null),
  )
}

/** Posição final da peça se descer direto (a sombra tracejada). */
export function dropPosition(board: Board, piece: Piece): Piece {
  let p = piece
  while (!collides(board, { ...p, y: p.y + 1 })) p = { ...p, y: p.y + 1 }
  return p
}

/** Gira com pequenos empurrões laterais quando encosta na parede. */
export function tryRotate(board: Board, piece: Piece): Piece {
  const shape = rotate(piece.shape)
  for (const kick of [0, -1, 1, -2, 2]) {
    const candidate = { ...piece, shape, x: piece.x + kick }
    if (!collides(board, candidate)) return candidate
  }
  return piece
}

/** Fixa a peça e remove linhas completas. */
export function lock(board: Board, piece: Piece): { board: Board; cleared: number } {
  const next = board.map((row) => [...row])
  for (const [x, y] of cellsOf(piece)) if (y >= 0) next[y][x] = 'piece'
  const kept = next.filter((row) => row.some((c) => c === null))
  const cleared = ROWS - kept.length
  const fresh = Array.from({ length: cleared }, () => Array<Cell>(COLS).fill(null))
  return { board: [...fresh, ...kept], cleared }
}

export const LINE_POINTS = [0, 100, 300, 500, 800]
