import { useQuery, useQueryClient } from '@tanstack/react-query'
import { HOME_PLAYER_USERNAME } from '../lib/homePlayer'
import {
  getRatedGameRatings,
  type PreviousRatings,
  type TimeClass,
} from '../lib/ratings'
import {
  getGameArchives,
  getMonthlyGames,
  getPlayer,
  getPlayerStats,
  isValidArchiveMonth,
  isValidArchiveYear,
  parseArchivePeriod,
  type ArchivePeriod,
} from '../services/chesscom'

const FIVE_MINUTES = 5 * 60 * 1000
const THIRTY_MINUTES = 30 * 60 * 1000

export const chesscomKeys = {
  all: ['chesscom'] as const,
  player: () => [...chesscomKeys.all, 'player', HOME_PLAYER_USERNAME] as const,
  playerStats: () => [...chesscomKeys.all, 'playerStats', HOME_PLAYER_USERNAME] as const,
  gameArchives: () =>
    [...chesscomKeys.all, 'gameArchives', HOME_PLAYER_USERNAME] as const,
  monthlyGames: (year: number, month: number) =>
    [...chesscomKeys.all, 'monthlyGames', HOME_PLAYER_USERNAME, year, month] as const,
  previousRatings: (timeClasses: string) =>
    [
      ...chesscomKeys.all,
      'previousRatings',
      HOME_PLAYER_USERNAME,
      timeClasses,
    ] as const,
}

export function usePlayer() {
  return useQuery({
    queryKey: chesscomKeys.player(),
    queryFn: () => getPlayer(HOME_PLAYER_USERNAME),
    staleTime: FIVE_MINUTES,
  })
}

export function usePlayerStats() {
  return useQuery({
    queryKey: chesscomKeys.playerStats(),
    queryFn: () => getPlayerStats(HOME_PLAYER_USERNAME),
    staleTime: FIVE_MINUTES,
  })
}

export function useGameArchives() {
  return useQuery({
    queryKey: chesscomKeys.gameArchives(),
    queryFn: () => getGameArchives(HOME_PLAYER_USERNAME),
    staleTime: THIRTY_MINUTES,
  })
}

export function useMonthlyGames(year: number | null, month: number | null) {
  const hasValidPeriod =
    year !== null &&
    month !== null &&
    isValidArchiveYear(year) &&
    isValidArchiveMonth(month)

  return useQuery({
    queryKey: chesscomKeys.monthlyGames(
      hasValidPeriod ? year : 0,
      hasValidPeriod ? month : 0,
    ),
    queryFn: () => {
      if (year === null || month === null) {
        return Promise.reject(new Error('Select a game archive to load monthly games.'))
      }
      return getMonthlyGames(HOME_PLAYER_USERNAME, year, month)
    },
    enabled: hasValidPeriod,
    staleTime: THIRTY_MINUTES,
  })
}

function emptyPreviousRatings(): PreviousRatings {
  return { rapid: null, blitz: null, bullet: null, daily: null }
}

export function usePreviousRatings(timeClasses: readonly TimeClass[]) {
  const queryClient = useQueryClient()
  const targetKey = timeClasses.join(',')

  return useQuery({
    queryKey: chesscomKeys.previousRatings(targetKey),
    enabled: timeClasses.length > 0,
    staleTime: THIRTY_MINUTES,
    queryFn: async () => {
      const archives = await queryClient.fetchQuery({
        queryKey: chesscomKeys.gameArchives(),
        queryFn: () => getGameArchives(HOME_PLAYER_USERNAME),
        staleTime: THIRTY_MINUTES,
      })
      const periods = archives.archives
        .map(parseArchivePeriod)
        .filter((period): period is ArchivePeriod => period !== null)
        .sort((a, b) => b.year - a.year || b.month - a.month)

      const remaining = new Set<TimeClass>(timeClasses)
      const recentRatings: Record<TimeClass, number[]> = {
        rapid: [],
        blitz: [],
        bullet: [],
        daily: [],
      }

      // Archives are walked newest-first and the scan stops once every rated time
      // class has its previous game, avoiding requests for unplayed history.
      for (const period of periods) {
        if (remaining.size === 0) {
          break
        }

        const monthlyGames = await queryClient.fetchQuery({
          queryKey: chesscomKeys.monthlyGames(period.year, period.month),
          queryFn: () =>
            getMonthlyGames(HOME_PLAYER_USERNAME, period.year, period.month),
          staleTime: THIRTY_MINUTES,
        })

        for (const timeClass of [...remaining]) {
          recentRatings[timeClass].push(
            ...getRatedGameRatings(monthlyGames.games, HOME_PLAYER_USERNAME, timeClass),
          )

          if (recentRatings[timeClass].length >= 2) {
            remaining.delete(timeClass)
          }
        }
      }

      const previousRatings = emptyPreviousRatings()
      for (const timeClass of timeClasses) {
        previousRatings[timeClass] = recentRatings[timeClass][1] ?? null
      }

      return previousRatings
    },
  })
}
