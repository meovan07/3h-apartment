export function todayVN() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())
}

// Clamp to the last day of the target month (e.g. Jan 31 -> Feb 28).
export function endDate(start: string, months: number) {
  const d = new Date(start + 'T00:00:00Z')
  if (!Number.isFinite(d.getTime())) return ''
  const day = d.getUTCDate()
  d.setUTCMonth(d.getUTCMonth() + months + 1, 0)
  d.setUTCDate(Math.min(day, d.getUTCDate()))
  return d.toISOString().slice(0, 10)
}
