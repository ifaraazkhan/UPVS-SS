// Date + display helpers. Storage is ISO (YYYY-MM-DD); UI shows DD-MM-YYYY.

export function isoToDisplay(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  if (!y || !m || !d) return iso
  return `${d}-${m}-${y}`
}

// <input type="date"> already uses ISO, so storage and the picker align.
export function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

export function truncate(text, n = 80) {
  if (!text) return ''
  return text.length > n ? text.slice(0, n) + '…' : text
}
