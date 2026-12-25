import { type BookingPreset, useBooking } from '../../hooks/useBooking'
import type { Dentist, Service } from '../../types/api'
import { ChipGroup } from '../ChipGroup'
import { BookingConfirmation } from './BookingConfirmation'
import { BookingForm } from './BookingForm'
import { BookingSummary } from './BookingSummary'

interface BookingProps {
  services: Service[]
  dentists: Dentist[]
  preset: BookingPreset
  onStartAgain: () => void
}

export function Booking({ services, dentists, preset, onStartAgain }: BookingProps) {
  const booking = useBooking(services, dentists, preset)

  const handleStartAgain = () => {
    booking.startAgain()
    onStartAgain()
  }

  if (booking.confirmation) {
    return (
      <BookingConfirmation confirmation={booking.confirmation} onStartAgain={handleStartAgain} />
    )
  }
  return (
    <>
      <ChipGroup
        label="What to book"
        chips={[
          { value: 'service', label: 'Book a service' },
          { value: 'dentist', label: 'Book a specific dentist' },
        ]}
        selected={booking.mode}
        onSelect={booking.chooseMode}
      />
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-18">
        <BookingForm booking={booking} services={services} />
        <BookingSummary booking={booking} />
      </div>
    </>
  )
}
