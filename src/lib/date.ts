const monthYearFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

const yearFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  timeZone: 'UTC',
})

function parseDate(value: string): Date | null {
  if (!value) return null
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value
  const date = new Date(normalized)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatMonthYear(value: string): string {
  const date = parseDate(value)
  return date ? monthYearFormatter.format(date) : value
}

export function formatYear(value: string): string {
  const date = parseDate(value)
  return date ? yearFormatter.format(date) : value
}
