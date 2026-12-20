import { useMonthlyGames } from '../../hooks/chesscom'
import { formatArchivePeriod, formatTimestamp } from '../../lib/format'
import { getAccuracySummary, getGameSummary } from '../../lib/games'
import { HOME_PLAYER_USERNAME } from '../../lib/homePlayer'
import { appHref, handleBackToDashboardClick } from '../../lib/router'
import { GameReplay } from './GameReplay'

interface AnalysisBoardPageProps {
  year: number
  month: number
  gameUuid: string
}

export function AnalysisBoardPage({ year, month, gameUuid }: AnalysisBoardPageProps) {
  const { data, error, isError, isFetching, isPending, refetch } = useMonthlyGames(year, month)
  const normalizedUsername = HOME_PLAYER_USERNAME.toLowerCase()
  const game = data?.games.find((candidate) => candidate.uuid === gameUuid) ?? null
  const summary = game ? getGameSummary(game, normalizedUsername) : null
  const accuracy = game && summary ? getAccuracySummary(game, summary.playerIsWhite) : null
  const archiveLabel = formatArchivePeriod(year, month)

  return (
    <main className="analysis-page">
      <a
        className="terminal-link analysis-back"
        href={appHref('/')}
        onClick={handleBackToDashboardClick}
      >
        ← Back to dashboard
      </a>
      <h1 id="analysis-board-heading" className="analysis-title">
        Analysis board
      </h1>

      {isPending ? (
        <p className="state-message" role="status">
          Loading game…
        </p>
      ) : isError ? (
        <div className="error-message" role="alert">
          <p>{error.message}</p>
          <button type="button" onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? 'Retrying…' : 'Retry'}
          </button>
        </div>
      ) : game === null || summary === null ? (
        <p className="state-message">
          This game was not found in the {archiveLabel} archive.
        </p>
      ) : (
        <section className="dashboard-card analysis-card" aria-labelledby="analysis-board-heading">
          <div className="analysis-game-header">
            <div>
              <p className="game-summary analysis-game-summary">
                <strong>{summary.outcome}</strong> vs {summary.opponentName} (
                {summary.opponentRating})
              </p>
              <p className="game-meta">
                {formatTimestamp(game.end_time)} · {summary.timeClass}
                {game.rated ? ' · Rated' : ' · Casual'} ·{' '}
                {summary.playerIsWhite ? 'White' : 'Black'}
              </p>
            </div>
            <span className={`result-badge result-${summary.outcome.toLowerCase()}`}>
              {summary.outcome}
            </span>
          </div>
          {accuracy ? <p className="game-accuracy">{accuracy}</p> : null}
          <GameReplay pgn={game.pgn} playerIsWhite={summary.playerIsWhite} />
        </section>
      )}
    </main>
  )
}
