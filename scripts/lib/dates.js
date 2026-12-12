// Calendar-date helpers shared by the build gates.
//
// A date-only value such as "2026-12-11" is a calendar day, not an instant.
// Parsing it as UTC midnight and comparing it against Date.now() rejects a
// review that happened today in any timezone that is behind UTC, and in the
// sitemap the same value is shifted into the next local day. The gates below
// compare calendar days in the reviewer's local frame instead.
//
// The same file also owns the epoch-second parsing rule, mirrored from
// src/lib/dates.ts: the content files store review dates both as calendar-day
// strings and as epoch timestamps, and a numeric timestamp under
// EPOCH_SECONDS_LIMIT is epoch seconds rather than milliseconds. 1778544000 is
// 2026-05-12; read as milliseconds it becomes 1970-01-21.

// 1e12 milliseconds is 2001-09-09. Any earlier instant read as milliseconds is
// implausible for a review date, so a numeric value below this limit is read
// as epoch seconds.
const EPOCH_SECONDS_LIMIT = 1e12

// A review date before 2000 can only come from a mis-scaled epoch value.
const MIN_REVIEW_DATE = '2000-01-01'

function pad(value) {
  return String(value).padStart(2, '0')
}

function localDateString(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// Parses a review date regardless of the encoding it was stored in.
function parseReviewDate(value) {
  if (value === null || value === undefined || value === '') return null
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return null
    const milliseconds = Math.abs(value) < EPOCH_SECONDS_LIMIT ? value * 1000 : value
    const date = new Date(milliseconds)
    return Number.isNaN(date.getTime()) ? null : date
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

// The instant a value names, as an ISO string.
function reviewDateIso(value) {
  const date = parseReviewDate(value)
  return date ? date.toISOString() : undefined
}

// The calendar day a value falls on, in UTC.
function reviewDateOnly(value) {
  const date = parseReviewDate(value)
  return date ? date.toISOString().slice(0, 10) : null
}

// True when the value names a real review day: not a mis-scaled epoch and not
// a day the site could not have reviewed something on yet.
function isPlausibleReviewDate(value, now = new Date()) {
  const calendarDate = calendarDateOf(value)
  if (!calendarDate) return false
  return calendarDate >= MIN_REVIEW_DATE && calendarDate <= localDateString(now)
}

// The calendar day a value falls on, in local time. Date-only strings are
// already calendar days and are returned unchanged. Epoch values are midnight
// UTC instants, so they are read in UTC to keep the day they name.
function calendarDateOf(value) {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  if (typeof value === 'number') return reviewDateOnly(value)
  const date = parseReviewDate(value)
  if (!date) return null
  return localDateString(date)
}

// True when the value names a calendar day later than today.
function isFutureDate(value, now = new Date()) {
  const calendarDate = calendarDateOf(value)
  if (!calendarDate) return false
  return calendarDate > localDateString(now)
}

module.exports = {
  localDateString,
  calendarDateOf,
  isFutureDate,
  parseReviewDate,
  reviewDateIso,
  reviewDateOnly,
  isPlausibleReviewDate,
}
