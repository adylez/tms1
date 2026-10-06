export function formatDateInput(value) {
  if (!value) return value
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return value
  const [, year, month, day] = match
  return new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString('en-MY', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

export function dateSortValue(value) {
  const parsed = new Date(value).getTime()
  return Number.isNaN(parsed) ? 0 : parsed
}

export function sortRecords(rows, sort, dateKeys = []) {
  if (!sort?.key) return rows
  const direction = sort.direction === 'desc' ? -1 : 1
  return [...rows].sort((a, b) => {
    let left = a?.[sort.key]
    let right = b?.[sort.key]
    if (dateKeys.includes(sort.key)) {
      left = dateSortValue(left)
      right = dateSortValue(right)
    }
    if (typeof left === 'number' && typeof right === 'number') return (left - right) * direction
    return String(left ?? '').localeCompare(String(right ?? ''), 'en', { numeric: true, sensitivity: 'base' }) * direction
  })
}

export function nextPrefixedId(rows, prefix, width = 3, minimum = 0) {
  const highest = rows.reduce((max, row) => {
    const value = String(row?.id || '')
    if (!value.startsWith(prefix)) return max
    const match = value.match(/(\d+)$/)
    return match ? Math.max(max, Number(match[1])) : max
  }, minimum)
  return `${prefix}${String(highest + 1).padStart(width, '0')}`
}

export function todayLabel() {
  return new Date().toLocaleDateString('en-MY', { day: '2-digit', month: 'short', year: 'numeric' })
}
