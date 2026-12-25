import type { RefObject } from 'react'
import type { BookingController } from '../../hooks/useBooking'
import { useClinicNow } from '../../hooks/useClinicNow'
import type { Slot } from '../../types/api'
import { formatDay, formatRelativeDay } from '../../utils/clinicTime'
import { AsyncContent } from '../AsyncContent'
import { FormField } from '../FormField'

interface TimePickerProps {
  booking: BookingController
  groupRef: RefObject<HTMLFieldSetElement | null>
}

interface SlotButtonProps {
  slot: Slot
  isSelected: boolean
  onSelect: (time: string) => void
}

function SlotButton({ slot, isSelected, onSelect }: SlotButtonProps) {
  const isOpen = slot.status === 'open'
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      disabled={!isOpen}
      onClick={() => onSelect(slot.time)}
      className="min-h-11.5 min-w-23 border border-ink bg-white px-3.5 text-[15px] font-medium aria-pressed:bg-ink aria-pressed:text-white disabled:border-line disabled:bg-[#f3f2ef] disabled:text-[#666e71] disabled:line-through"
    >
      {isOpen ? slot.time : `${slot.time} (${slot.status})`}
    </button>
  )
}

export function TimePicker({ booking, groupRef }: TimePickerProps) {
  const { date: today } = useClinicNow()
  const { availability, days, day, time, movedFrom, errors } = booking
  return (
    <>
      <AsyncContent state={availability} loadingLabel="Loading open times…">
        {() =>
          day ? (
            <>
              <FormField label="Date">
                {(attributes) => (
                  <select
                    {...attributes}
                    className="field"
                    value={day.date}
                    onChange={(event) => booking.chooseDate(event.target.value)}
                  >
                    {days.map(({ date, isOpen }) => (
                      <option key={date} value={date} disabled={!isOpen}>
                        {formatDay(date)}
                      </option>
                    ))}
                  </select>
                )}
              </FormField>
              <p role="status" className="-mt-3 text-sm text-muted empty:hidden">
                {movedFrom &&
                  `There is no open time ${formatRelativeDay(movedFrom, today)}, so ${formatDay(day.date)} is shown instead.`}
              </p>
              <fieldset
                ref={groupRef}
                tabIndex={-1}
                aria-describedby={errors.time ? 'time-error' : undefined}
              >
                <legend className="mb-2 text-[15px] font-semibold">Time</legend>
                <div className="flex flex-wrap gap-2">
                  {day.slots.map((slot) => (
                    <SlotButton
                      key={slot.time}
                      slot={slot}
                      isSelected={slot.time === time}
                      onSelect={booking.chooseTime}
                    />
                  ))}
                </div>
              </fieldset>
            </>
          ) : (
            <p role="status">No open times in the next two weeks. Please call the clinic.</p>
          )
        }
      </AsyncContent>
      {/* Outside the loaded content, so it stays when the times cannot be loaded again. */}
      {errors.time && (
        <p id="time-error" role="alert" className="-mt-3 text-sm font-medium text-danger">
          {errors.time}
        </p>
      )}
    </>
  )
}
