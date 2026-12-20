import type { GameArchives, MonthlyGames, PlayerProfile, PlayerStats } from './types'

export type {
  Game,
  GameArchives,
  GamePlayer,
  MonthlyGames,
  PlayerProfile,
  PlayerRatingRecord,
  PlayerStats,
} from './types'

const CHESSCOM_API_BASE_URL = 'https://api.chess.com/pub'
const USERNAME_PATTERN = /^[a-z0-9_-]+$/
const MIN_ARCHIVE_YEAR = 2007

export class ChessComApiError extends Error {
  readonly status: number | undefined

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ChessComApiError'
    this.status = status
  }
}

export interface ArchivePeriod {
  year: number
  month: number
}

function requireValidUsername(username: string): string {
  const normalized = username.trim().toLowerCase()

  if (!normalized) {
    throw new ChessComApiError('Enter a Chess.com username.', 400)
  }

  if (!USERNAME_PATTERN.test(normalized)) {
    throw new ChessComApiError(
      'Chess.com usernames can only contain letters, numbers, hyphens, and underscores.',
      400,
    )
  }

  return normalized
}

async function fetchChessCom<T>(path: string): Promise<T> {
  let response: Response

  try {
    response = await fetch(`${CHESSCOM_API_BASE_URL}${path}`, {
      headers: { Accept: 'application/json' },
    })
  } catch {
    throw new ChessComApiError(
      'Unable to reach Chess.com. Check your connection and try again.',
    )
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new ChessComApiError('No Chess.com account found for that username.', 404)
    }

    throw new ChessComApiError(
      `Chess.com request failed (${response.status}). Please try again later.`,
      response.status,
    )
  }

  try {
    return (await response.json()) as T
  } catch {
    throw new ChessComApiError('Chess.com returned an unexpected response.')
  }
}

export function getPlayer(username: string): Promise<PlayerProfile> {
  const name = requireValidUsername(username)
  return fetchChessCom<PlayerProfile>(`/player/${encodeURIComponent(name)}`)
}

export function getPlayerStats(username: string): Promise<PlayerStats> {
  const name = requireValidUsername(username)
  return fetchChessCom<PlayerStats>(`/player/${encodeURIComponent(name)}/stats`)
}

export function getGameArchives(username: string): Promise<GameArchives> {
  const name = requireValidUsername(username)
  return fetchChessCom<GameArchives>(`/player/${encodeURIComponent(name)}/games/archives`)
}

export function getMonthlyGames(
  username: string,
  year: number,
  month: number,
): Promise<MonthlyGames> {
  const name = requireValidUsername(username)
  const period = requireValidPeriod(year, month)

  return fetchChessCom<MonthlyGames>(
    `/player/${encodeURIComponent(name)}/games/${period.year}/${String(period.month).padStart(2, '0')}`,
  )
}

export function isValidArchiveYear(year: number): boolean {
  return Number.isInteger(year) && year >= MIN_ARCHIVE_YEAR && year <= 9999
}

export function isValidArchiveMonth(month: number): boolean {
  return Number.isInteger(month) && month >= 1 && month <= 12
}

function requireValidPeriod(year: number, month: number): ArchivePeriod {
  if (!isValidArchiveYear(year)) {
    throw new ChessComApiError('Choose a valid archive year.', 400)
  }

  if (!isValidArchiveMonth(month)) {
    throw new ChessComApiError('Choose a valid archive month.', 400)
  }

  return { year, month }
}

export function parseArchivePeriod(archiveUrl: string): ArchivePeriod | null {
  const match = /\/games\/(\d{4})\/(\d{2})\/?$/.exec(archiveUrl)
  if (!match) {
    return null
  }

  const year = Number(match[1])
  const month = Number(match[2])
  if (!isValidArchiveYear(year) || !isValidArchiveMonth(month)) {
    return null
  }

  return { year, month }
}
