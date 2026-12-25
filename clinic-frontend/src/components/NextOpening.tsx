import type { DayAvailability, Dentist } from '../types/api'
import { formatRelativeDay } from '../utils/clinicTime'
import { findNextOpening } from '../utils/openings'

interface NextOpeningProps {
  /** Null while the times are not known; nothing is shown then. */
  days: DayAvailability[] | null
  dentist: Dentist
  today: string
}

export function NextOpening({ days, dentist, today }: NextOpeningProps) {
  if (!days) {
    return null
  }
  const next = findNextOpening(days, [dentist])
  return (
    <span className="block">
      {next ? `Next open: ${formatRelativeDay(next.date, today)}, ${next.time}` : 'Fully booked'}
    </span>
  )
}
