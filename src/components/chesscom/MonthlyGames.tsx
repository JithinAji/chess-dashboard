import { useMonthlyGames } from '../../hooks/chesscom'
import { formatArchivePeriod, formatTimestamp } from '../../lib/format'
import { getGameSummary } from '../../lib/games'
import { HOME_PLAYER_USERNAME } from '../../lib/homePlayer'
import { analysisBoardPath, appHref, handleInternalLinkClick } from '../../lib/router'

interface MonthlyGamesProps {
  year: number | null
  month: number | null
}

export function MonthlyGames({ year, month }: MonthlyGamesProps) {
  const { data, error, isError, isFetching, isPending, refetch } = useMonthlyGames(
    year,
    month,
  )

  const periodLabel =
    year !== null && month !== null ? formatArchivePeriod(year, month) : null
  const normalizedUsername = HOME_PLAYER_USERNAME.toLowerCase()
  const games = data
    ? [...data.games].sort((a, b) => b.end_time - a.end_time)
    : []

  return (
    <section className="dashboard-card" aria-labelledby="monthly-games-heading">
      <h2 id="monthly-games-heading">
        Monthly games{periodLabel ? ` — ${periodLabel}` : ''}
      </h2>

      {year === null || month === null ? (
        <p className="state-message">Select a game archive to view monthly games.</p>
      ) : isPending ? (
        <p className="state-message" role="status">
          Loading monthly games…
        </p>
      ) : isError ? (
        <div className="error-message" role="alert">
          <p>{error.message}</p>
          <button type="button" onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? 'Retrying…' : 'Retry'}
          </button>
        </div>
      ) : games.length === 0 ? (
        <p className="state-message">No games were played in this month.</p>
      ) : (
        <>
          <p className="monthly-summary">
            {games.length.toLocaleString()} {games.length === 1 ? 'game' : 'games'}
          </p>
          <ul className="games-list">
            {games.map((game) => {
              const summary = getGameSummary(game, normalizedUsername)
              const analysisHref =
                year !== null && month !== null
                  ? analysisBoardPath(year, month, game.uuid)
                  : '/'

              return (
                <li key={game.uuid} className="game-item">
                  <div className="game-row">
                    <div>
                      <p className="game-summary">
                        <strong>{summary.outcome}</strong> vs {summary.opponentName} (
                        {summary.opponentRating})
                      </p>
                      <p className="game-meta">
                        {formatTimestamp(game.end_time)} · {summary.timeClass}
                        {game.rated ? ' · Rated' : ' · Casual'}
                      </p>
                    </div>
                    <div className="game-actions">
                      <span
                        className={`result-badge result-${summary.outcome.toLowerCase()}`}
                      >
                        {summary.outcome}
                      </span>
                      <a
                        href={appHref(analysisHref)}
                        className="terminal-link game-analysis-link"
                        aria-label={`Open analysis board for game against ${summary.opponentName}`}
                        onClick={(event) =>
                          handleInternalLinkClick(event, analysisHref, {
                            fromChessDashboard: true,
                          })
                        }
                      >
                        Open analysis board
                      </a>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </section>
  )
}
