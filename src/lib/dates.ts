// Shared review-date parsing.
//
// The content files mix two encodings for the same kind of value: a calendar
// day such as "2026-12-11" and an epoch timestamp. A numeric timestamp under
// EPOCH_SECONDS_LIMIT is epoch seconds, not epoch milliseconds: 1778544000 is
// 2026-05-12, but read as milliseconds it becomes 1970-01-21. Every consumer
// (page templates, sitemap, search index, and the indexing gate) reads dates
// through this helper, so one value can never render as two different days.
//
// Mirrored by scripts/lib/dates.js. The two files are kept in sync on purpose:
// the app renders the dates and the gates judge them.

export type ReviewDateValue = string | number | null | undefined

// 1e12 milliseconds is 2001-09-09. Any earlier instant read as milliseconds is
// implausible for a review date, so a numeric value below this limit is read
// as epoch seconds.
const EPOCH_SECONDS_LIMIT = 1e12

// A review date before 2000 can only come from a mis-scaled epoch value, so
// the gate treats it as missing evidence rather than as a real review.
const MIN_REVIEW_DATE = '2000-01-01'

function pad(value: number) {
  return String(value).padStart(2, '0')
}

export function localDateString(date: Date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseReviewDate(value?: ReviewDateValue): Date | null {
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

export function reviewDateIso(value?: ReviewDateValue): string | undefined {
  const date = parseReviewDate(value)
  return date ? date.toISOString() : undefined
}

// The calendar day a value falls on, in UTC. The search index stores plain
// "YYYY-MM-DD" days, so the day has to be read in one fixed frame.
export function reviewDateOnly(value?: ReviewDateValue): string | null {
  const date = parseReviewDate(value)
  return date ? date.toISOString().slice(0, 10) : null
}

// The calendar day a value falls on, in local time. A date-only string is
// already a calendar day and is returned unchanged. An epoch value is a
// midnight-UTC instant, so it is read in UTC to keep the day it names.
export function calendarDateOf(value?: ReviewDateValue): string | null {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  if (typeof value === 'number') return reviewDateOnly(value)
  const date = parseReviewDate(value)
  if (!date) return null
  return localDateString(date)
}

// True when the value names a calendar day later than today.
export function isFutureDate(value?: ReviewDateValue, now: Date = new Date()) {
  const calendarDate = calendarDateOf(value)
  if (!calendarDate) return false
  return calendarDate > localDateString(now)
}

// True when the value names a real review day: not a mis-scaled epoch and not
// a day the site could not have reviewed something on yet.
export function isPlausibleReviewDate(value?: ReviewDateValue, now: Date = new Date()) {
  const calendarDate = calendarDateOf(value)
  if (!calendarDate) return false
  return calendarDate >= MIN_REVIEW_DATE && calendarDate <= localDateString(now)
}
