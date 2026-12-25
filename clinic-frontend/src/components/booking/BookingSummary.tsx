import type { BookingController } from '../../hooks/useBooking'
import { formatDay } from '../../utils/clinicTime'

interface BookingSummaryProps {
  booking: BookingController
}

export function BookingSummary({ booking }: BookingSummaryProps) {
  const { service, dentist, day, time } = booking
  return (
    <aside aria-label="Your appointment" className="md:sticky md:top-24">
      <div className="bg-pale p-6 md:p-10">
        <h2 className="font-sans text-[19px] font-semibold">Your appointment</h2>
        <p className="mt-3">
          <strong className="font-semibold">{service?.name ?? 'Dental consultation'}</strong>
          {dentist && ` with ${dentist.name}`}
        </p>
        {day && (
          <p className="mt-2 text-sm text-muted">
            {formatDay(day.date)}
            {time ? ` at ${time}` : ', choose a time'}
          </p>
        )}
        {service && <p className="text-sm text-muted">Whole treatment: {service.visits}</p>}
      </div>
      <p className="mt-6 text-sm text-muted">Demo website. Dentists’ days and times are samples.</p>
    </aside>
  )
}
