import { formatArchivePeriod } from '../../lib/format'
import { parseArchivePeriod, type ArchivePeriod } from '../../services/chesscom'

interface GameArchivesProps {
  archives: string[]
  selectedArchive: string | null
  onSelect: (archive: string) => void
}

export function GameArchives({ archives, selectedArchive, onSelect }: GameArchivesProps) {
  const entries = archives
    .map((url) => ({ url, period: parseArchivePeriod(url) }))
    .filter(
      (entry): entry is { url: string; period: ArchivePeriod } => entry.period !== null,
    )
    .sort(
      (a, b) =>
        b.period.year - a.period.year || b.period.month - a.period.month,
    )

  if (entries.length === 0) {
    return <p className="state-message">No game archives available.</p>
  }

  return (
    <ul className="archive-list">
      {entries.map(({ url, period }) => {
        const isSelected = url === selectedArchive

        return (
          <li key={url}>
            <button
              type="button"
              className={isSelected ? 'archive-button selected' : 'archive-button'}
              aria-pressed={isSelected}
              onClick={() => onSelect(url)}
            >
              {formatArchivePeriod(period.year, period.month)}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
