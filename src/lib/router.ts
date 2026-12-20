import { useSyncExternalStore, type MouseEvent } from 'react'
import { isValidArchiveMonth, isValidArchiveYear } from '../services/chesscom'

export type AppRoute =
  | { name: 'dashboard' }
  | { name: 'analysis'; year: number; month: number; gameUuid: string }
  | { name: 'not-found' }

const ROUTE_CHANGE_EVENT = 'chess-website:route-change'
const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '')

export function appHref(path: string): string {
  return `${BASE_PATH}${path}`
}

function subscribeToRouteChange(onChange: () => void): () => void {
  window.addEventListener('popstate', onChange)
  window.addEventListener(ROUTE_CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener(ROUTE_CHANGE_EVENT, onChange)
  }
}

function getPathname(): string {
  const { pathname } = window.location
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    return pathname.slice(BASE_PATH.length) || '/'
  }
  return pathname
}

export function usePathname(): string {
  return useSyncExternalStore(subscribeToRouteChange, getPathname)
}

export function navigate(
  to: string,
  options: { replace?: boolean; state?: unknown } = {},
): void {
  const href = appHref(to)
  if (options.replace) {
    window.history.replaceState(options.state ?? null, '', href)
  } else {
    window.history.pushState(options.state ?? null, '', href)
  }
  window.dispatchEvent(new Event(ROUTE_CHANGE_EVENT))
}

export function analysisBoardPath(year: number, month: number, gameUuid: string): string {
  return `/analysis/${year}/${String(month).padStart(2, '0')}/${encodeURIComponent(gameUuid)}`
}

export function parseRoute(pathname: string): AppRoute {
  if (pathname === '/' || pathname === '') {
    return { name: 'dashboard' }
  }

  const match = /^\/analysis\/(\d{4})\/(\d{2})\/([^/]+)\/?$/.exec(pathname)
  if (!match) {
    return { name: 'not-found' }
  }

  const year = Number(match[1])
  const month = Number(match[2])
  if (!isValidArchiveYear(year) || !isValidArchiveMonth(month)) {
    return { name: 'not-found' }
  }

  let gameUuid: string
  try {
    gameUuid = decodeURIComponent(match[3])
  } catch {
    return { name: 'not-found' }
  }

  if (!gameUuid) {
    return { name: 'not-found' }
  }

  return { name: 'analysis', year, month, gameUuid }
}

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}

function isDashboardNavigationState(state: unknown): boolean {
  return (
    typeof state === 'object' &&
    state !== null &&
    'fromChessDashboard' in state &&
    state.fromChessDashboard === true
  )
}

export function handleInternalLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  to: string,
  state: unknown = null,
): void {
  if (!isPlainLeftClick(event)) {
    return
  }
  event.preventDefault()
  navigate(to, { state })
}

export function handleBackToDashboardClick(event: MouseEvent<HTMLAnchorElement>): void {
  if (!isPlainLeftClick(event)) {
    return
  }
  event.preventDefault()
  if (isDashboardNavigationState(window.history.state)) {
    window.history.back()
  } else {
    navigate('/', { replace: true })
  }
}
