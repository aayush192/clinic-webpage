import axios from 'axios'
import type { FieldProblem } from '../types/api'

interface ErrorBody {
  error?: { code?: string; message?: string; details?: FieldProblem[] }
}

const OFFLINE_MESSAGE = 'We could not reach the clinic. Check your connection and try again.'

/** A failed request, with a message that is safe to show to visitors. */
export class ApiError extends Error {
  /** Null when the API itself did not answer, for example a timeout or a gateway error page. */
  readonly status: number | null
  readonly details: FieldProblem[]

  constructor(message: string, status: number | null, details: FieldProblem[]) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api/v1',
  timeout: 15_000,
})

function toApiError(error: unknown): unknown {
  if (axios.isCancel(error) || !axios.isAxiosError<ErrorBody>(error)) {
    return error
  }
  const body = error.response?.data?.error
  return new ApiError(
    body?.message ?? OFFLINE_MESSAGE,
    body ? (error.response?.status ?? null) : null,
    body?.details ?? [],
  )
}

client.interceptors.response.use(undefined, (error: unknown) => Promise.reject(toApiError(error)))

export { client }
