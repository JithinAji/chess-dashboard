import { useEffect, useMemo, useState } from 'react'
import type { PieceSymbol } from 'chess.js'
import { boardFromFen, buildReplayPositions, type BoardSquare } from '../../lib/pgn'

interface GameReplayProps {
  pgn: string | undefined
  playerIsWhite: boolean
}

const PIECE_GLYPHS: Record<PieceSymbol, string> = {
  k: '♚',
  q: '♛',
  r: '♜',
  b: '♝',
  n: '♞',
  p: '♟',
}

const PIECE_NAMES: Record<PieceSymbol, string> = {
  k: 'king',
  q: 'queen',
  r: 'rook',
  b: 'bishop',
  n: 'knight',
  p: 'pawn',
}

function describeSquare(square: BoardSquare): string {
  if (!square.piece) {
    return `${square.square}, empty`
  }

  const color = square.piece.color === 'w' ? 'white' : 'black'
  return `${square.square}, ${color} ${PIECE_NAMES[square.piece.type]}`
}

export function GameReplay({ pgn, playerIsWhite }: GameReplayProps) {
  const positions = useMemo(() => buildReplayPositions(pgn), [pgn])
  const [ply, setPly] = useState(0)
  const lastPly = positions ? positions.length - 1 : 0

  useEffect(() => {
    if (!positions) {
      return
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
        return
      }
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setPly((current) => Math.max(0, Math.min(lastPly, current - 1)))
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setPly((current) => Math.min(lastPly, Math.max(0, current + 1)))
      } else if (event.key === 'Home') {
        event.preventDefault()
        setPly(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        setPly(lastPly)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [positions, lastPly])

  if (!positions) {
    return <p className="state-message">No moves are available for this game.</p>
  }

  const currentPly = Math.min(ply, lastPly)
  const position = positions[currentPly]
  const squares = boardFromFen(position.fen)
  const orientedSquares = playerIsWhite ? squares : [...squares].reverse()

  const moveLabel =
    currentPly === 0 || position.san === null
      ? 'Starting position'
      : `${position.moveNumber}${position.color === 'w' ? '.' : '...'} ${position.san}`

  return (
    <div className="game-replay">
      <div
        className="chess-board"
        role="group"
        aria-label={`Game replay board, ${playerIsWhite ? 'White' : 'Black'} at the bottom. Use the arrow keys to step through moves.`}
        tabIndex={0}
      >
        {orientedSquares.map((square, index) => {
          const row = Math.floor(index / 8)
          const col = index % 8
          const isLastMoveSquare =
            currentPly > 0 &&
            (square.square === position.from || square.square === position.to)
          const squareClass = [
            'chess-square',
            square.isLight ? 'chess-square-light' : 'chess-square-dark',
            isLastMoveSquare ? 'chess-square-last' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <div
              key={square.square}
              className={squareClass}
              role="img"
              aria-label={describeSquare(square)}
            >
              {row === 7 ? (
                <span className="chess-coord chess-coord-file" aria-hidden="true">
                  {square.square[0]}
                </span>
              ) : null}
              {col === 0 ? (
                <span className="chess-coord chess-coord-rank" aria-hidden="true">
                  {square.square[1]}
                </span>
              ) : null}
              {square.piece ? (
                <span
                  className={`chess-piece chess-piece-${square.piece.color === 'w' ? 'white' : 'black'}`}
                  aria-hidden="true"
                >
                  {PIECE_GLYPHS[square.piece.type]}
                </span>
              ) : null}
            </div>
          )
        })}
      </div>

      <div className="replay-controls">
        <div className="replay-buttons" role="group" aria-label="Replay controls">
          <button
            type="button"
            className="replay-button"
            onClick={() => setPly(0)}
            disabled={currentPly === 0}
            aria-label="First move"
          >
            ⏮
          </button>
          <button
            type="button"
            className="replay-button"
            onClick={() => setPly(currentPly - 1)}
            disabled={currentPly === 0}
            aria-label="Previous move"
          >
            ◀
          </button>
          <button
            type="button"
            className="replay-button"
            onClick={() => setPly(currentPly + 1)}
            disabled={currentPly === lastPly}
            aria-label="Next move"
          >
            ▶
          </button>
          <button
            type="button"
            className="replay-button"
            onClick={() => setPly(lastPly)}
            disabled={currentPly === lastPly}
            aria-label="Last move"
          >
            ⏭
          </button>
        </div>
        <p className="replay-status" aria-live="polite">
          <span className="replay-move">{moveLabel}</span>
          <span className="replay-count">
            {currentPly} / {lastPly}
          </span>
        </p>
      </div>
    </div>
  )
}
