import { type ReactNode, useRef } from 'react'
import { flushSync } from 'react-dom'
import type { BookingController } from '../../hooks/useBooking'
import { useClinicNow } from '../../hooks/useClinicNow'
import { NextOpening } from '../NextOpening'
import { ToothMark } from '../ToothMark'
import { DentistDetails } from './DentistDetails'

interface DentistPickerProps {
  booking: BookingController
}

interface DentistOptionProps {
  value: string
  isChecked: boolean
  onChoose: (slug: string) => void
  children: ReactNode
}

function DentistOption({ value, isChecked, onChoose, children }: DentistOptionProps) {
  return (
    <label className="relative flex min-h-16 cursor-pointer items-center gap-4 border border-[#b9bfc1] pr-4 hover:border-ink has-checked:border-ink has-checked:bg-pale has-checked:shadow-[inset_0_0_0_1px_var(--color-ink)] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal-dark">
      <input
        type="radio"
        name="dentist"
        value={value}
        checked={isChecked}
        onChange={() => onChoose(value)}
        className="absolute inset-0 cursor-pointer opacity-0"
      />
      {children}
    </label>
  )
}

export function DentistPicker({ booking }: DentistPickerProps) {
  const { date: today } = useClinicNow()
  const listRef = useRef<HTMLDivElement>(null)
  const { choices, dentist, service } = booking

  const handleOpenList = () => {
    // The button goes away, so the list must be on the page before it can take the focus.
    flushSync(booking.openList)
    listRef.current?.querySelector<HTMLInputElement>('input:checked')?.focus()
  }

  if (choices.length === 0) {
    return <p>No dentist is listed for this service yet. Please call the clinic.</p>
  }
  return (
    <fieldset>
      <legend className="mb-2 text-[15px] font-semibold">
        {!booking.isListOpen && 'Your dentist'}
        {booking.isListOpen &&
          (service ? `Dentists for ${service.name.toLowerCase()}` : 'Choose a dentist')}
      </legend>
      {booking.isListOpen && (
        <div ref={listRef} className="mb-4 grid gap-2.5">
          {!booking.isDentistRequired && (
            <DentistOption value="" isChecked={!dentist} onChoose={booking.chooseDentist}>
              <span className="py-3 pl-4">
                <span className="block font-semibold">Any available dentist</span>
                <span className="block text-sm text-muted">Shows all open times</span>
              </span>
            </DentistOption>
          )}
          {choices.map((choice) => (
            <DentistOption
              key={choice.slug}
              value={choice.slug}
              isChecked={choice.slug === dentist?.slug}
              onChoose={booking.chooseDentist}
            >
              <span className="grid h-19 w-16 shrink-0 place-items-center bg-[#dcedf0] text-[#3f9dab]">
                <ToothMark className="w-10" />
              </span>
              <span>
                <span className="block font-semibold">{choice.name}</span>
                <span className="block text-sm text-muted">{choice.specialty}</span>
                <span className="block text-sm text-muted">
                  <NextOpening days={booking.availability.data} dentist={choice} today={today} />
                </span>
              </span>
            </DentistOption>
          ))}
        </div>
      )}
      {dentist && <DentistDetails dentist={dentist} />}
      {!booking.isListOpen && choices.length > 1 && (
        <button type="button" className="text-link mt-2" onClick={handleOpenList}>
          Choose another dentist
        </button>
      )}
    </fieldset>
  )
}
