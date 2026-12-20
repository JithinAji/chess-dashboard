import type { Game, PlayerStats } from '../services/chesscom'

export type TimeClass = 'rapid' | 'blitz' | 'bullet' | 'daily'

export const TIME_CLASSES: readonly TimeClass[] = ['rapid', 'blitz', 'bullet', 'daily']

export const TIME_CLASS_LABELS: Record<TimeClass, string> = {
  rapid: 'Rapid',
  blitz: 'Blitz',
  bullet: 'Bullet',
  daily: 'Daily',
}

const STATS_KEYS: Record<TimeClass, keyof PlayerStats> = {
  rapid: 'chess_rapid',
  blitz: 'chess_blitz',
  bullet: 'chess_bullet',
  daily: 'chess_daily',
}

export type PreviousRatings = Record<TimeClass, number | null>

export type RatingChange = 'up' | 'down' | 'unchanged' | 'unknown'

export function getCurrentRating(stats: PlayerStats, timeClass: TimeClass): number | null {
  return stats[STATS_KEYS[timeClass]]?.last?.rating ?? null
}

export function getRatingChange(
  currentRating: number,
  previousRating: number | null | undefined,
): RatingChange {
  if (previousRating === null || previousRating === undefined) {
    return 'unknown'
  }

  if (currentRating > previousRating) {
    return 'up'
  }

  if (currentRating < previousRating) {
    return 'down'
  }

  return 'unchanged'
}

export function getRatedGameRatings(
  games: Game[],
  username: string,
  timeClass: TimeClass,
): number[] {
  const normalizedUsername = username.trim().toLowerCase()
  const ratings: Array<{ endTime: number; rating: number }> = []

  for (const game of games) {
    if (!game.rated || game.time_class !== timeClass) {
      continue
    }

    const whiteUsername = game.white.username.toLowerCase()
    const blackUsername = game.black.username.toLowerCase()
    const player =
      whiteUsername === normalizedUsername
        ? game.white
        : blackUsername === normalizedUsername
          ? game.black
          : null

    if (player === null) {
      continue
    }

    ratings.push({ endTime: game.end_time, rating: player.rating })
  }

  return ratings.sort((a, b) => b.endTime - a.endTime).map((entry) => entry.rating)
}
