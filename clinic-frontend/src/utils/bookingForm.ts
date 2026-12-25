import type { FieldProblem } from '../types/api'

export interface PatientDetails {
  patientName: string
  phone: string
  notes: string
}

export type BookingErrors = Partial<Record<keyof PatientDetails | 'time' | 'form', string>>

export const NOTES_LIMIT = 500
const PHONE_PATTERN = /^\+?[\d\s\-()]{7,20}$/

const hasPhoneDigits = (phone: string) => /^\d{7,15}$/.test(phone.replace(/\D/g, ''))

export function validateBooking(details: PatientDetails, time: string | null): BookingErrors {
  const errors: BookingErrors = {}
  if (!time) {
    errors.time = 'Pick a time to continue.'
  }
  if (details.patientName.trim().length < 2) {
    errors.patientName = 'Enter your full name so the clinic can confirm.'
  }
  if (!PHONE_PATTERN.test(details.phone.trim()) || !hasPhoneDigits(details.phone)) {
    errors.phone = 'Enter a phone number, for example 9800000000.'
  }
  return errors
}

const isField = (field: string): field is keyof PatientDetails =>
  field === 'patientName' || field === 'phone' || field === 'notes'

/** Puts the API's messages next to the fields they belong to. */
export function errorsFromApi(message: string, details: FieldProblem[]): BookingErrors {
  const errors: BookingErrors = {}
  for (const { field, message: problem } of details) {
    if (isField(field)) {
      errors[field] = problem
    }
  }
  return Object.keys(errors).length ? errors : { form: message }
}
