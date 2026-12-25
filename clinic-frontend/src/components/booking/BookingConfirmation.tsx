import { useEffect, useRef } from 'react'
import type { AppointmentConfirmation } from '../../types/api'
import { CLINIC, PHONE_LINK } from '../../utils/clinic'
import { formatDay } from '../../utils/clinicTime'
import { DefinitionRow } from '../DefinitionRow'

interface BookingConfirmationProps {
  confirmation: AppointmentConfirmation
  onStartAgain: () => void
}

export function BookingConfirmation({ confirmation, onStartAgain }: BookingConfirmationProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <div className="mt-9 max-w-[640px] bg-pale p-6 md:p-10">
      <h2 ref={headingRef} tabIndex={-1} className="outline-none">
        Your appointment is booked
      </h2>
      <dl className="mt-5">
        <DefinitionRow term="Reference">{confirmation.reference}</DefinitionRow>
        <DefinitionRow term="For">
          {confirmation.serviceName ?? 'Dental consultation'}
        </DefinitionRow>
        <DefinitionRow term="Dentist">{confirmation.doctorName}</DefinitionRow>
        <DefinitionRow term="When">
          {formatDay(confirmation.date)} at {confirmation.time}
        </DefinitionRow>
      </dl>
      <p className="mt-5">
        Keep the reference. To change your appointment, call{' '}
        <a href={PHONE_LINK} className="underline underline-offset-4">
          {CLINIC.phone}
        </a>
        .
      </p>
      <button type="button" className="btn mt-6" onClick={onStartAgain}>
        Book another appointment
      </button>
    </div>
  )
}
