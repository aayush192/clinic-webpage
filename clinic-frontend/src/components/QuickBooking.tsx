import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router'
import { useClinicNow } from '../hooks/useClinicNow'
import type { DayAvailability, Dentist, Service } from '../types/api'
import { bookingLink } from '../utils/bookingLink'
import { formatDay, formatRelativeDay } from '../utils/clinicTime'
import { dentistsFor, findNextOpening, slotsForDentists } from '../utils/openings'
import { Container } from './Container'
import { FormField } from './FormField'

interface QuickBookingProps {
  services: Service[] | null
  dentists: Dentist[] | null
  availability: DayAvailability[] | null
}

/** Uses what is loaded so far, and still leads to the booking page when nothing is. */
export function QuickBooking({ services, dentists, availability }: QuickBookingProps) {
  const navigate = useNavigate()
  const { date: today } = useClinicNow()
  const [chosenService, setChosenService] = useState('')
  const [chosenDate, setChosenDate] = useState('')

  const service = chosenService || (services?.[0]?.slug ?? '')
  const offering = dentistsFor(dentists ?? [], service)
  const openDays = (availability ?? []).filter((day) =>
    slotsForDentists(day, offering).some(({ status }) => status === 'open'),
  )
  const date = openDays.some((day) => day.date === chosenDate)
    ? chosenDate
    : (openDays[0]?.date ?? '')
  const next = findNextOpening(openDays, offering)
  const nextDentist = offering.find(({ slug }) => slug === next?.dentistSlug)
  const isReady = Boolean(services && dentists && availability)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    navigate(bookingLink({ service, date }))
  }

  return (
    <Container className="relative -top-16 -mb-16">
      <form
        onSubmit={handleSubmit}
        className="grid items-end gap-5 bg-pale p-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] md:px-10 md:py-7"
      >
        <FormField label="What do you need?">
          {(attributes) => (
            <select
              {...attributes}
              className="field"
              value={service}
              onChange={(event) => setChosenService(event.target.value)}
            >
              {services?.map(({ slug, name }) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              )) ?? <option value="">Any service</option>}
            </select>
          )}
        </FormField>
        <FormField label="Which day?">
          {(attributes) => (
            <select
              {...attributes}
              className="field"
              value={date}
              onChange={(event) => setChosenDate(event.target.value)}
            >
              {openDays.length === 0 && <option value="">Next open day</option>}
              {openDays.map((day) => (
                <option key={day.date} value={day.date}>
                  {formatDay(day.date)}
                </option>
              ))}
            </select>
          )}
        </FormField>
        <button type="submit" className="btn">
          See times
        </button>
        <p role="status" className="min-h-6 md:col-span-3">
          {next &&
            `Next open time: ${formatRelativeDay(next.date, today)} at ${next.time} with ${nextDentist?.name}.`}
          {isReady && !next && 'No open times in the next two weeks. Please call the clinic.'}
        </p>
      </form>
    </Container>
  )
}
