import type { DoctorRecord } from '../repositories/doctorRepository.js';
import { findDoctors } from '../repositories/doctorRepository.js';
import { findServiceSummary } from '../repositories/serviceRepository.js';
import { notFound } from '../utils/appError.js';

interface DoctorSelection {
  service: { id: number; name: string } | null;
  /** Dentists who match both filters. Empty when the chosen dentist does not offer the service. */
  doctors: DoctorRecord[];
}

export async function selectDoctors(serviceSlug?: string, doctorSlug?: string): Promise<DoctorSelection> {
  const [service, doctors] = await Promise.all([
    serviceSlug === undefined ? null : findServiceSummary(serviceSlug),
    findDoctors(doctorSlug),
  ]);
  if (serviceSlug !== undefined && !service) {
    throw notFound('This service');
  }
  if (doctorSlug !== undefined && doctors.length === 0) {
    throw notFound('This dentist');
  }
  const matching = service
    ? doctors.filter((doctor) => doctor.services.some((offered) => offered.slug === service.slug))
    : doctors;
  return { service, doctors: matching };
}
