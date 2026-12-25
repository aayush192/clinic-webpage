import type { DoctorRecord } from '../repositories/doctorRepository.js';
import { findDoctors } from '../repositories/doctorRepository.js';
import type { DoctorDetails } from '../types/api.js';

export function toDoctorDetails(doctor: DoctorRecord): DoctorDetails {
  const { slug, name, specialty, about, services, availabilities } = doctor;
  const days = [...new Set(availabilities.map((slot) => slot.weekday))].sort((a, b) => a - b);
  const times = [...new Set(availabilities.map((slot) => slot.time))].sort();
  return { slug, name, specialty, about, days, times, services };
}

export async function listDoctors(): Promise<DoctorDetails[]> {
  const doctors = await findDoctors();
  return doctors.map(toDoctorDetails);
}
