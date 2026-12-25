import { useState } from 'react'
import { ApiError } from '../services/apiClient'
import { createAppointment } from '../services/appointments'
import { getAvailability } from '../services/catalogue'
import type { AppointmentConfirmation, Dentist, Service } from '../types/api'
import {
  type BookingErrors,
  type PatientDetails,
  errorsFromApi,
  validateBooking,
} from '../utils/bookingForm'
import { CLINIC } from '../utils/clinic'
import { dentistsFor, slotsForDentists } from '../utils/openings'
import { useApi } from './useApi'

export type BookingMode = 'service' | 'dentist'

export interface BookingPreset {
  service: string | null
  dentist: string | null
  date: string | null
  time: string | null
}

const NO_DETAILS: PatientDetails = { patientName: '', phone: '', notes: '' }

const NO_RESPONSE_MESSAGE = `We did not get a reply, so your appointment may already be booked. Please call the clinic on ${CLINIC.phone} before you try again.`

const isSlotProblem = (error: unknown): error is ApiError =>
  error instanceof ApiError && (error.status === 409 || error.status === 422)

/** Everything the booking form knows and can do. The API has the final say on each booking. */
export function useBooking(services: Service[], dentists: Dentist[], preset: BookingPreset) {
  const presetService = services.find(({ slug }) => slug === preset.service)
  const presetDentist = dentists.find(({ slug }) => slug === preset.dentist)

  const [mode, setMode] = useState<BookingMode>(
    presetDentist && !presetService ? 'dentist' : 'service',
  )
  const [serviceSlug, setServiceSlug] = useState(presetService?.slug ?? services[0]?.slug ?? '')
  const [chosenDentist, setChosenDentist] = useState(presetDentist?.slug ?? '')
  const [isListOpen, setIsListOpen] = useState(!presetDentist)
  const [chosenDate, setChosenDate] = useState(preset.date ?? '')
  const [chosenTime, setChosenTime] = useState(preset.time)
  const [details, setDetails] = useState(NO_DETAILS)
  const [errors, setErrors] = useState<BookingErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmation, setConfirmation] = useState<AppointmentConfirmation | null>(null)
  const availability = useApi(getAvailability)

  const service = mode === 'service' ? services.find(({ slug }) => slug === serviceSlug) : undefined
  const choices = mode === 'service' ? dentistsFor(dentists, serviceSlug) : dentists
  const isDentistRequired = mode === 'dentist' || choices.length === 1
  const dentist =
    choices.find(({ slug }) => slug === chosenDentist) ??
    (isDentistRequired ? choices[0] : undefined)

  const days = (availability.data ?? []).map((day) => {
    const slots = slotsForDentists(day, dentist ? [dentist] : choices)
    return { date: day.date, slots, isOpen: slots.some(({ status }) => status === 'open') }
  })
  // A date from the link can be past or not a date at all, so only listed days count.
  const wantedDate = days.some(({ date }) => date === chosenDate) ? chosenDate : ''
  // When the wanted day has no open time, use the next open day, or else the first one.
  const day =
    days.find(({ date, isOpen }) => isOpen && date >= wantedDate) ??
    days.find(({ isOpen }) => isOpen)
  const isDayMoved = Boolean(day && wantedDate && day.date !== wantedDate)
  // A time only counts on the day it was chosen for.
  const slot =
    day?.date === chosenDate
      ? day.slots.find(({ time, status }) => time === chosenTime && status === 'open')
      : undefined
  const time = slot?.time ?? null

  const clearChoice = () => {
    setChosenTime(null)
    setErrors({})
  }

  const chooseMode = (next: BookingMode) => {
    setMode(next)
    setChosenDentist('')
    setIsListOpen(true)
    clearChoice()
  }

  const chooseService = (slug: string) => {
    setServiceSlug(slug)
    setChosenDentist('')
    setIsListOpen(true)
    clearChoice()
  }

  const chooseDentist = (slug: string) => {
    setChosenDentist(slug)
    clearChoice()
  }

  const chooseDate = (date: string) => {
    setChosenDate(date)
    clearChoice()
  }

  const chooseTime = (next: string) => {
    if (day) {
      setChosenDate(day.date)
    }
    setChosenTime(next)
    setErrors((current) => ({ ...current, time: undefined }))
  }

  const changeDetail = (field: keyof PatientDetails, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }))
  }

  /** Returns the problems found, so the form can move focus to the first one. */
  const submit = async (): Promise<BookingErrors> => {
    if (isSubmitting) {
      return {}
    }
    const problems = validateBooking(details, time)
    setErrors(problems)
    if (!day || !time || Object.keys(problems).length) {
      return problems
    }
    setIsSubmitting(true)
    try {
      const notes = details.notes.trim()
      const booked = await createAppointment({
        ...(service && { serviceSlug: service.slug }),
        ...(dentist && { doctorSlug: dentist.slug }),
        date: day.date,
        time,
        patientName: details.patientName.trim(),
        phone: details.phone.trim(),
        ...(notes && { notes }),
      })
      setConfirmation(booked)
      setDetails(NO_DETAILS)
      return {}
    } catch (error) {
      return handleFailure(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFailure = (error: unknown): BookingErrors => {
    let problems: BookingErrors = {
      form: 'Something went wrong. Please try again or call the clinic.',
    }
    const hasNoResponse = error instanceof ApiError && error.status === null
    if (hasNoResponse || isSlotProblem(error)) {
      problems = hasNoResponse ? { form: NO_RESPONSE_MESSAGE } : { time: error.message }
      setChosenTime(null)
      availability.reload()
    } else if (error instanceof ApiError) {
      problems = errorsFromApi(error.message, error.details)
    }
    setErrors(problems)
    return problems
  }

  const startAgain = () => {
    setConfirmation(null)
    clearChoice()
    availability.reload()
  }

  return {
    mode,
    service,
    serviceSlug,
    choices,
    dentist,
    isDentistRequired,
    isListOpen: (isListOpen || !dentist) && choices.length > 1,
    openList: () => setIsListOpen(true),
    availability,
    days,
    day,
    movedFrom: isDayMoved ? wantedDate : null,
    time,
    details,
    errors,
    isSubmitting,
    confirmation,
    chooseMode,
    chooseService,
    chooseDentist,
    chooseDate,
    chooseTime,
    changeDetail,
    submit,
    startAgain,
  }
}

export type BookingController = ReturnType<typeof useBooking>
