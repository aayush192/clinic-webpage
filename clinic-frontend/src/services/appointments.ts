import type { AppointmentConfirmation, AppointmentRequest } from '../types/api'
import { client } from './apiClient'

export async function createAppointment(
  request: AppointmentRequest,
): Promise<AppointmentConfirmation> {
  const response = await client.post<{ data: AppointmentConfirmation }>('/appointments', request)
  return response.data.data
}
