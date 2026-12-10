// Calendar-date helpers shared by the build gates.
//
// A date-only value such as "2026-12-11" is a calendar day, not an instant.
// Parsing it as UTC midnight and comparing it against Date.now() rejects a
// review that happened today in any timezone that is behind UTC, and in the
// sitemap the same value is shifted into the next local day. The gates below
// compare calendar days in the reviewer's local frame instead.

function pad(value) {
  return String(value).padStart(2, '0')
}

function localDateString(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// The calendar day a value falls on, in local time. Date-only strings are
// already calendar days and are returned unchanged.
function calendarDateOf(value) {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return localDateString(date)
}

// True when the value names a calendar day later than today.
function isFutureDate(value, now = new Date()) {
  const calendarDate = calendarDateOf(value)
  if (!calendarDate) return false
  return calendarDate > localDateString(now)
}

module.exports = { localDateString, calendarDateOf, isFutureDate }
