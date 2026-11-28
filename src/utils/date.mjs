/** @enum {number} */
export const DAY_OF_WEEK = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
}

const dateFormatter = new Intl.DateTimeFormat(navigator.language, {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  weekday: 'long',
})
const relativeDateFormatter = new Intl.RelativeTimeFormat(navigator.language, {
  numeric: 'auto',
  style: 'long',
})

/** @param {Date} date */
export function daysUntilFriday(date) {
  return (DAY_OF_WEEK.FRIDAY - date.getDay() + 7) % 7
}

/**
 * @param {Readonly<Date>} date
 * @param {number} days
 */
export function addDays(date, days) {
  const resultDate = new Date(date)
  resultDate.setDate(date.getDate() + days)
  return resultDate
}

/** @param {Date} date */
export function formatDate(date) {
  return dateFormatter.format(date)
}

/** @param {number} days */
export function formatRelativeDays(days) {
  return relativeDateFormatter.format(days, 'days')
}
