import type { DayAvailability, Dentist, Slot } from '../types/api'

export interface Opening {
  date: string
  time: string
  dentistSlug: string
}

export const dentistsFor = (dentists: Dentist[], serviceSlug: string) =>
  dentists.filter((dentist) => dentist.services.some(({ slug }) => slug === serviceSlug))

const weekdayOf = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay()

/** The times these dentists work on a day, with the status that applies to them. */
export function slotsForDentists(day: DayAvailability, dentists: Dentist[]): Slot[] {
  const working = dentists.filter(({ days }) => days.includes(weekdayOf(day.date)))
  return day.slots
    .filter(({ time }) => working.some(({ times }) => times.includes(time)))
    .map((slot) => {
      const doctorSlugs = slot.doctorSlugs.filter((slug) =>
        working.some((dentist) => dentist.slug === slug),
      )
      const takenStatus = slot.status === 'passed' ? 'passed' : 'booked'
      return { time: slot.time, doctorSlugs, status: doctorSlugs.length ? 'open' : takenStatus }
    })
}

/** The first open time among these dentists, or null when all days are full. */
export function findNextOpening(days: DayAvailability[], dentists: Dentist[]): Opening | null {
  for (const day of days) {
    const slot = slotsForDentists(day, dentists).find(({ status }) => status === 'open')
    const dentistSlug = slot?.doctorSlugs[0]
    if (slot && dentistSlug) {
      return { date: day.date, time: slot.time, dentistSlug }
    }
  }
  return null
}
