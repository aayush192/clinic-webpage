import type { DayAvailability, Dentist, Service, ServiceDetail } from '../types/api'
import { client } from './apiClient'

export async function getServices(signal: AbortSignal): Promise<Service[]> {
  const response = await client.get<{ data: Service[] }>('/services', { signal })
  return response.data.data
}

export async function getService(slug: string, signal: AbortSignal): Promise<ServiceDetail> {
  const response = await client.get<{ data: ServiceDetail }>(
    `/services/${encodeURIComponent(slug)}`,
    { signal },
  )
  return response.data.data
}

export async function getDentists(signal: AbortSignal): Promise<Dentist[]> {
  const response = await client.get<{ data: Dentist[] }>('/doctors', { signal })
  return response.data.data
}

/** Open, booked and passed times of every dentist for the next two weeks. */
export async function getAvailability(signal: AbortSignal): Promise<DayAvailability[]> {
  const response = await client.get<{ data: DayAvailability[] }>('/availability', { signal })
  return response.data.data
}
