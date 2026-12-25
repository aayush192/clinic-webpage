import { findServices, findServiceWithDoctors } from '../repositories/serviceRepository.js';
import type { ServiceDetails, ServiceSummary } from '../types/api.js';
import { notFound } from '../utils/appError.js';
import { faqSchema, stepsSchema } from '../validators/serviceContent.js';
import { toDoctorDetails } from './doctorService.js';

export const listServices = (): Promise<ServiceSummary[]> => findServices();

export async function getService(slug: string): Promise<ServiceDetails> {
  const service = await findServiceWithDoctors(slug);
  if (!service) {
    throw notFound('This service');
  }
  const { name, category, visits, description, what, why, who, before, after } = service;
  return {
    slug,
    name,
    category,
    visits,
    description,
    what,
    why,
    who,
    steps: stepsSchema.parse(service.steps),
    before,
    after,
    faq: faqSchema.parse(service.faq),
    doctors: service.doctors.map(toDoctorDetails),
  };
}
