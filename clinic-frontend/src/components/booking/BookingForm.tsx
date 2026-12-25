import { type FormEvent, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import type { BookingController } from '../../hooks/useBooking'
import type { Service } from '../../types/api'
import { FormField } from '../FormField'
import { DentistPicker } from './DentistPicker'
import { PatientFields } from './PatientFields'
import { TimePicker } from './TimePicker'

interface BookingFormProps {
  booking: BookingController
  services: Service[]
}

export function BookingForm({ booking, services }: BookingFormProps) {
  const timeRef = useRef<HTMLFieldSetElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const notesRef = useRef<HTMLTextAreaElement>(null)
  const formErrorRef = useRef<HTMLParagraphElement>(null)
  const { service, errors } = booking

  useEffect(() => {
    if (errors.form) {
      formErrorRef.current?.focus()
    }
  }, [errors.form])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const problems = await booking.submit()
    if (problems.time) {
      timeRef.current?.focus()
    } else if (problems.patientName) {
      nameRef.current?.focus()
    } else if (problems.phone) {
      phoneRef.current?.focus()
    } else if (problems.notes) {
      notesRef.current?.focus()
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      {booking.mode === 'service' && (
        <>
          <FormField label="Service">
            {(attributes) => (
              <select
                {...attributes}
                className="field"
                value={booking.serviceSlug}
                onChange={(event) => booking.chooseService(event.target.value)}
              >
                {services.map(({ slug, name }) => (
                  <option key={slug} value={slug}>
                    {name}
                  </option>
                ))}
              </select>
            )}
          </FormField>
          {service && (
            <div className="bg-pale px-5 py-4 text-[15px]">
              <p>{service.description}</p>
              <Link to={`/services/${service.slug}`} className="text-link">
                Read what happens and how to prepare
              </Link>
            </div>
          )}
        </>
      )}
      <DentistPicker booking={booking} />
      <TimePicker booking={booking} groupRef={timeRef} />
      <PatientFields booking={booking} nameRef={nameRef} phoneRef={phoneRef} notesRef={notesRef} />
      {errors.form && (
        <p ref={formErrorRef} tabIndex={-1} role="alert" className="font-medium text-danger">
          {errors.form}
        </p>
      )}
      <button type="submit" className="btn" disabled={booking.isSubmitting || !booking.day}>
        {booking.isSubmitting ? 'Booking…' : 'Confirm appointment'}
      </button>
    </form>
  )
}
