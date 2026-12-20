import { usePlayerStats, usePreviousRatings } from '../../hooks/chesscom'
import {
  TIME_CLASSES,
  TIME_CLASS_LABELS,
  getCurrentRating,
  getRatingChange,
  type RatingChange,
  type TimeClass,
} from '../../lib/ratings'

const CHANGE_SYMBOLS: Record<Exclude<RatingChange, 'unknown'>, string> = {
  up: '▲',
  down: '▼',
  unchanged: '–',
}

const CHANGE_LABELS: Record<Exclude<RatingChange, 'unknown'>, string> = {
  up: 'Increased since previous game',
  down: 'Decreased since previous game',
  unchanged: 'Unchanged since previous game',
}

interface RatingTileProps {
  timeClass: TimeClass
  rating: number | null
  previousRating: number | null
}

function RatingTile({ timeClass, rating, previousRating }: RatingTileProps) {
  const change = rating === null ? null : getRatingChange(rating, previousRating)
  const indicator = change !== null && change !== 'unknown' ? change : null

  return (
    <li className="rating-tile">
      <h3 className="rating-label">{TIME_CLASS_LABELS[timeClass]}</h3>
      {rating === null ? (
        <p className="rating-unrated">Unrated</p>
      ) : (
        <div className="rating-value-row">
          <span className="rating-value">{rating}</span>
          {indicator !== null ? (
            <span
              className={`rating-change rating-change-${indicator}`}
              role="img"
              aria-label={CHANGE_LABELS[indicator]}
              title={CHANGE_LABELS[indicator]}
            >
              <span aria-hidden="true">{CHANGE_SYMBOLS[indicator]}</span>
            </span>
          ) : null}
        </div>
      )}
    </li>
  )
}

export function PlayerRatings() {
  const { data, error, isError, isFetching, isPending, refetch } = usePlayerStats()
  const ratedTimeClasses = data
    ? TIME_CLASSES.filter((timeClass) => getCurrentRating(data, timeClass) !== null)
    : []
  const {
    data: previousRatings,
    error: previousError,
    isError: isPreviousError,
    isFetching: isPreviousFetching,
    refetch: refetchPrevious,
  } = usePreviousRatings(ratedTimeClasses)

  return (
    <section className="dashboard-card" aria-labelledby="ratings-heading">
      <h2 id="ratings-heading">Ratings</h2>

      {isPending ? (
        <p className="state-message" role="status">
          Loading ratings…
        </p>
      ) : isError ? (
        <div className="error-message" role="alert">
          <p>{error.message}</p>
          <button type="button" onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? 'Retrying…' : 'Retry'}
          </button>
        </div>
      ) : (
        <>
          <ul className="ratings-grid">
            {TIME_CLASSES.map((timeClass) => (
              <RatingTile
                key={timeClass}
                timeClass={timeClass}
                rating={getCurrentRating(data, timeClass)}
                previousRating={previousRatings?.[timeClass] ?? null}
              />
            ))}
          </ul>

          {isPreviousError ? (
            <div className="error-message rating-change-error" role="alert">
              <p>Could not load rating changes: {previousError.message}</p>
              <button
                type="button"
                onClick={() => void refetchPrevious()}
                disabled={isPreviousFetching}
              >
                {isPreviousFetching ? 'Retrying…' : 'Retry'}
              </button>
            </div>
          ) : null}
        </>
      )}
    </section>
  )
}
