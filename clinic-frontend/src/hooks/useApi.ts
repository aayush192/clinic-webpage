import { useCallback, useEffect, useState } from 'react'
import { ApiError } from '../services/apiClient'

type Load<T> = (signal: AbortSignal) => Promise<T>

interface Settled<T> {
  load: Load<T>
  attempt: number
  data: T | null
  error: Error | null
}

export interface ApiState<T> {
  data: T | null
  error: Error | null
  isLoading: boolean
  isMissing: boolean
  /** Loads again. Data that is already shown stays until the new data arrives. */
  reload: () => void
}

/**
 * Loads data and cancels the request when the component goes away.
 * `load` must keep the same identity between renders (a module function or useCallback).
 */
export function useApi<T>(load: Load<T>): ApiState<T> {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<Settled<T> | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    const settle = (data: T | null, error: Error | null) => {
      if (!controller.signal.aborted) {
        setSettled({ load, attempt, data, error })
      }
    }
    load(controller.signal).then(
      (data) => settle(data, null),
      (reason: unknown) =>
        settle(null, reason instanceof Error ? reason : new Error('The request failed.')),
    )
    return () => controller.abort()
  }, [load, attempt])

  const reload = useCallback(() => setAttempt((current) => current + 1), [])
  const current = settled?.load === load ? settled : null
  const isLoading = current?.attempt !== attempt
  const error = isLoading ? null : (current?.error ?? null)

  return {
    data: current?.data ?? null,
    error,
    isLoading,
    isMissing: error instanceof ApiError && error.status === 404,
    reload,
  }
}
