import { BOOKING_WINDOW_DAYS } from '../constants/booking.js';
import type { NewAppointment } from '../repositories/appointmentRepository.js';
import { insertAppointment, isSlotBooked } from '../repositories/appointmentRepository.js';
import type { AppointmentConfirmation } from '../types/api.js';
import { AppError } from '../utils/appError.js';
import { addDays, clinicNow, hasPassed } from '../utils/clinicTime.js';
import { createReference } from '../utils/reference.js';
import type { CreateAppointmentInput } from '../validators/appointment.js';
import { worksAt } from './availabilityService.js';
import { selectDoctors } from './doctorSelection.js';

const MAX_REFERENCE_ATTEMPTS = 5;

const slotUnavailable = (message: string): AppError => new AppError(422, 'SLOT_UNAVAILABLE', message);

function assertBookableDate(date: string, time: string): void {
  const now = clinicNow();
  if (hasPassed(date, time, now)) {
    throw slotUnavailable('This time has passed. Please choose another one.');
  }
  if (date > addDays(now.date, BOOKING_WINDOW_DAYS - 1)) {
    throw slotUnavailable('Appointments open two weeks ahead. Please choose an earlier date.');
  }
}

/** Saves the appointment and returns its reference, or null when the slot is already booked. */
async function bookSlot(details: Omit<NewAppointment, 'reference'>): Promise<string | null> {
  for (let attempt = 0; attempt < MAX_REFERENCE_ATTEMPTS; attempt += 1) {
    const reference = createReference();
    if (await insertAppointment({ ...details, reference })) {
      return reference;
    }
    if (await isSlotBooked(details.doctorId, details.date, details.time)) {
      return null;
    }
    // The slot is free, so the reference was the duplicate: try another one.
  }
  throw new Error('Could not create a unique appointment reference');
}

export async function createAppointment(input: CreateAppointmentInput): Promise<AppointmentConfirmation> {
  const { serviceSlug, doctorSlug, date, time, patientName, phone, notes } = input;
  const { service, doctors } = await selectDoctors(serviceSlug, doctorSlug);
  if (doctors.length === 0) {
    throw slotUnavailable('No dentist offers this service at that time.');
  }
  assertBookableDate(date, time);
  const candidates = doctors.filter((doctor) => worksAt(doctor, date, time));
  if (candidates.length === 0) {
    throw slotUnavailable('There are no appointments at that time. Please choose another one.');
  }

  // The database decides who gets the slot, so two people booking at once cannot both succeed.
  for (const doctor of candidates) {
    const reference = await bookSlot({
      doctorId: doctor.id,
      serviceId: service?.id ?? null,
      date,
      time,
      patientName,
      phone,
      notes: notes || null,
    });
    if (reference) {
      return { reference, serviceName: service?.name ?? null, doctorName: doctor.name, date, time };
    }
  }
  throw new AppError(409, 'SLOT_TAKEN', 'That time has just been booked. Please choose another one.');
}
