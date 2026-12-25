import { CLINIC } from './clinic'

export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

export interface ClinicMoment {
  /** YYYY-MM-DD in Nepal. */
  date: string
  /** HH:MM in Nepal. */
  time: string
  weekday: number
}

const NEPAL_OFFSET_MS = 345 * 60_000 // UTC+5:45, no daylight saving
const DAY_MS = 86_400_000

const asUtcDate = (date: string) => new Date(`${date}T00:00:00Z`)

const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
  asUtcDate(date).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' })

export function getClinicMoment(now: Date): ClinicMoment {
  const local = new Date(now.getTime() + NEPAL_OFFSET_MS)
  const iso = local.toISOString()
  return { date: iso.slice(0, 10), time: iso.slice(11, 16), weekday: local.getUTCDay() }
}

export const formatLongDate = (date: string) =>
  formatDate(date.slice(0, 10), { day: 'numeric', month: 'long', year: 'numeric' })

export const formatDay = (date: string) =>
  formatDate(date, { weekday: 'long', day: 'numeric', month: 'short' })

/** "today", "tomorrow" or the full day. */
export function formatRelativeDay(date: string, today: string): string {
  const daysAhead = (asUtcDate(date).getTime() - asUtcDate(today).getTime()) / DAY_MS
  if (daysAhead === 0) {
    return 'today'
  }
  return daysAhead === 1 ? 'tomorrow' : formatDay(date)
}

export const formatWeekdays = (days: number[]) =>
  days.map((day) => WEEKDAYS[day]?.slice(0, 3)).join(', ')

export function getOpeningStatus({ weekday, time }: ClinicMoment): string {
  const today = CLINIC.hours[weekday]
  if (today && time < today.open) {
    return `Closed now, opens today at ${today.open}`
  }
  if (today && time < today.close) {
    return `Open now, until ${today.close}`
  }
  for (let ahead = 1; ahead <= 7; ahead += 1) {
    const nextDay = (weekday + ahead) % 7
    const next = CLINIC.hours[nextDay]
    if (next) {
      return `Closed now, opens ${WEEKDAYS[nextDay]} at ${next.open}`
    }
  }
  return 'Closed now'
}
