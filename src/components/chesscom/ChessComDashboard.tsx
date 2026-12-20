import { useGameArchives } from '../../hooks/chesscom'
import { parseArchivePeriod } from '../../services/chesscom'
import { ClassBooking } from '../ClassBooking'
import { GameArchives } from './GameArchives'
import { MonthlyGames } from './MonthlyGames'
import { PlayerProfile } from './PlayerProfile'
import { PlayerRatings } from './PlayerRatings'

interface ChessComDashboardProps {
  chosenArchive: string | null
  onChooseArchive: (archive: string) => void
}

export function ChessComDashboard({
  chosenArchive,
  onChooseArchive,
}: ChessComDashboardProps) {
  const archivesQuery = useGameArchives()

  const archives = archivesQuery.data?.archives ?? []
  const activeArchive =
    chosenArchive !== null && archives.includes(chosenArchive)
      ? chosenArchive
      : (archives[archives.length - 1] ?? null)
  const activePeriod = activeArchive ? parseArchivePeriod(activeArchive) : null

  return (
    <main className="dashboard">
      <PlayerProfile />

      <div className="dashboard-sections">
        <ClassBooking />

        <PlayerRatings />

        <section className="dashboard-card" aria-labelledby="game-archives-heading">
          <h2 id="game-archives-heading">Game archives</h2>

          {archivesQuery.isPending ? (
            <p className="state-message" role="status">
              Loading game archives…
            </p>
          ) : archivesQuery.isError ? (
            <div className="error-message" role="alert">
              <p>{archivesQuery.error.message}</p>
              <button
                type="button"
                onClick={() => void archivesQuery.refetch()}
                disabled={archivesQuery.isFetching}
              >
                {archivesQuery.isFetching ? 'Retrying…' : 'Retry'}
              </button>
            </div>
          ) : (
            <GameArchives
              archives={archives}
              selectedArchive={activeArchive}
              onSelect={onChooseArchive}
            />
          )}
        </section>

        <MonthlyGames
          year={activePeriod?.year ?? null}
          month={activePeriod?.month ?? null}
        />
      </div>
    </main>
  )
}
