import type { Game } from '../services/chesscom'

export type GameOutcome = 'Win' | 'Loss' | 'Draw'

export interface GameSummary {
  outcome: GameOutcome
  opponentName: string
  opponentRating: number
  timeClass: string
  playerIsWhite: boolean
}

export function getGameSummary(game: Game, normalizedUsername: string): GameSummary {
  const playerIsWhite = game.white.username.toLowerCase() === normalizedUsername
  const opponent = playerIsWhite ? game.black : game.white

  let outcome: GameOutcome = 'Draw'
  if (game.white.result === 'win') {
    outcome = playerIsWhite ? 'Win' : 'Loss'
  } else if (game.black.result === 'win') {
    outcome = playerIsWhite ? 'Loss' : 'Win'
  }

  return {
    outcome,
    opponentName: opponent.username,
    opponentRating: opponent.rating,
    timeClass: game.time_class,
    playerIsWhite,
  }
}

export function getAccuracySummary(game: Game, playerIsWhite: boolean): string | null {
  const playerAccuracy = playerIsWhite ? game.accuracies?.white : game.accuracies?.black
  const opponentAccuracy = playerIsWhite ? game.accuracies?.black : game.accuracies?.white

  if (playerAccuracy === undefined && opponentAccuracy === undefined) {
    return null
  }

  const parts: string[] = []
  if (playerAccuracy !== undefined) {
    parts.push(`You ${playerAccuracy}%`)
  }
  if (opponentAccuracy !== undefined) {
    parts.push(`Opponent ${opponentAccuracy}%`)
  }
  return `Accuracy: ${parts.join(' · ')}`
}
