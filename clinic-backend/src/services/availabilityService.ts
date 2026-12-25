import { BOOKING_WINDOW_DAYS } from '../constants/booking.js';
import { findBookedSlots } from '../repositories/appointmentRepository.js';
import type { DoctorRecord } from '../repositories/doctorRepository.js';
import type { AvailabilityDay, AvailabilitySlot } from '../types/api.js';
import { AppError } from '../utils/appError.js';
import type { ClinicMoment } from '../utils/clinicTime.js';
import { addDays, clinicNow, fromDbDate, hasPassed, weekdayOf } from '../utils/clinicTime.js';
import { selectDoctors } from './doctorSelection.js';

const slotKey = (doctorId: number, date: string, time: string): string => `${doctorId}|${date}|${time}`;

/** True when the dentist works at this time on this weekday, whether or not it is booked. */
export const worksAt = (doctor: DoctorRecord, date: string, time: string): boolean =>
  doctor.availabilities.some((slot) => slot.weekday === weekdayOf(date) && slot.time === time);

function buildDay(date: string, doctors: DoctorRecord[], booked: Set<string>, now: ClinicMoment): AvailabilityDay {
  const weekday = weekdayOf(date);
  const doctorTimes = doctors.flatMap((doctor) =>
    doctor.availabilities.filter((slot) => slot.weekday === weekday).map(({ time }) => ({ doctor, time })),
  );
  const times = [...new Set(doctorTimes.map((slot) => slot.time))].sort();
  const slots = times.map((time): AvailabilitySlot => {
    if (hasPassed(date, time, now)) {
      return { time, status: 'passed', doctorSlugs: [] };
    }
    const doctorSlugs = doctorTimes
      .filter((slot) => slot.time === time && !booked.has(slotKey(slot.doctor.id, date, time)))
      .map((slot) => slot.doctor.slug);
    return { time, status: doctorSlugs.length > 0 ? 'open' : 'booked', doctorSlugs };
  });
  return { date, slots };
}

export async function getAvailability(serviceSlug?: string, doctorSlug?: string): Promise<AvailabilityDay[]> {
  const { doctors } = await selectDoctors(serviceSlug, doctorSlug);
  if (doctorSlug !== undefined && doctors.length === 0) {
    throw new AppError(400, 'VALIDATION_ERROR', 'This dentist does not offer this service.', [
      { field: 'doctor', message: 'Choose a dentist who offers this service.' },
    ]);
  }
  const now = clinicNow();
  const dates = Array.from({ length: BOOKING_WINDOW_DAYS }, (_, index) => addDays(now.date, index));
  const appointments = await findBookedSlots(
    doctors.map((doctor) => doctor.id),
    now.date,
    addDays(now.date, BOOKING_WINDOW_DAYS - 1),
  );
  const booked = new Set(appointments.map(({ doctorId, date, time }) => slotKey(doctorId, fromDbDate(date), time)));
  return dates.map((date) => buildDay(date, doctors, booked, now));
}
