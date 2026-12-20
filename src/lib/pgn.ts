import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js'

export interface ReplayPosition {
  fen: string
  san: string | null
  from: Square | null
  to: Square | null
  color: Color | null
  moveNumber: number
}

export interface BoardSquare {
  square: Square
  piece: { color: Color; type: PieceSymbol } | null
  isLight: boolean
}

function parseFullMoveNumber(fen: string): number {
  const fullMove = Number(fen.split(' ')[5])
  return Number.isFinite(fullMove) ? fullMove : 0
}

export function buildReplayPositions(pgn: string | undefined): ReplayPosition[] | null {
  if (!pgn?.trim()) {
    return null
  }

  const chess = new Chess()
  try {
    chess.loadPgn(pgn)
  } catch {
    return null
  }

  const history = chess.history({ verbose: true })
  if (history.length === 0) {
    return null
  }

  const startFen = history[0].before
  const positions: ReplayPosition[] = [
    {
      fen: startFen,
      san: null,
      from: null,
      to: null,
      color: null,
      moveNumber: 0,
    },
  ]

  for (const move of history) {
    positions.push({
      fen: move.after,
      san: move.san,
      from: move.from,
      to: move.to,
      color: move.color,
      moveNumber: parseFullMoveNumber(move.before),
    })
  }

  return positions
}

export function boardFromFen(fen: string): BoardSquare[] {
  const chess = new Chess(fen)

  return chess.board().flatMap((row, rankIndex) =>
    row.map((cell, fileIndex) => {
      const square = `${String.fromCharCode(97 + fileIndex)}${8 - rankIndex}` as Square
      return {
        square,
        piece: cell ? { color: cell.color, type: cell.type } : null,
        isLight: chess.squareColor(square) === 'light',
      }
    }),
  )
}
