import type { RefObject } from 'react'
import type { BookingController } from '../../hooks/useBooking'
import { NOTES_LIMIT } from '../../utils/bookingForm'
import { FormField } from '../FormField'

interface PatientFieldsProps {
  booking: BookingController
  nameRef: RefObject<HTMLInputElement | null>
  phoneRef: RefObject<HTMLInputElement | null>
  notesRef: RefObject<HTMLTextAreaElement | null>
}

export function PatientFields({ booking, nameRef, phoneRef, notesRef }: PatientFieldsProps) {
  const { details, errors, changeDetail } = booking
  return (
    <>
      <FormField label="Full name" error={errors.patientName}>
        {(attributes) => (
          <input
            {...attributes}
            ref={nameRef}
            className="field"
            autoComplete="name"
            required
            maxLength={100}
            value={details.patientName}
            onChange={(event) => changeDetail('patientName', event.target.value)}
          />
        )}
      </FormField>
      <FormField label="Phone" error={errors.phone}>
        {(attributes) => (
          <input
            {...attributes}
            ref={phoneRef}
            className="field"
            type="tel"
            autoComplete="tel"
            placeholder="98XXXXXXXX"
            required
            maxLength={20}
            value={details.phone}
            onChange={(event) => changeDetail('phone', event.target.value)}
          />
        )}
      </FormField>
      <FormField label="Notes (optional)" error={errors.notes}>
        {(attributes) => (
          <textarea
            {...attributes}
            ref={notesRef}
            className="field"
            rows={3}
            maxLength={NOTES_LIMIT}
            value={details.notes}
            onChange={(event) => changeDetail('notes', event.target.value)}
          />
        )}
      </FormField>
    </>
  )
}
