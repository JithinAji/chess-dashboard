export function formatTimestamp(seconds: number | undefined): string {
  if (seconds === undefined) {
    return 'Unknown'
  }

  return new Date(seconds * 1000).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatArchivePeriod(year: number, month: number): string {
  return new Date(year, month - 1, 1).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
  })
}
