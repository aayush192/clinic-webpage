import type { ReactNode } from 'react'
import type { ApiState } from '../hooks/useApi'

interface AsyncContentProps<T> {
  state: ApiState<T>
  loadingLabel: string
  emptyLabel?: string
  isEmpty?: (data: T) => boolean
  children: (data: T) => ReactNode
}

/** Shows data, or the loading, error or empty message in its place. */
export function AsyncContent<T>({
  state,
  loadingLabel,
  emptyLabel,
  isEmpty,
  children,
}: AsyncContentProps<T>) {
  const { data, error, reload } = state
  if (error) {
    return (
      <div role="alert" className="border border-current p-6">
        <p>{error.message}</p>
        <button type="button" className="btn mt-4" onClick={reload}>
          Try again
        </button>
      </div>
    )
  }
  if (data === null) {
    return (
      <p role="status" className="py-10">
        {loadingLabel}
      </p>
    )
  }
  return isEmpty?.(data) ? <p className="py-10">{emptyLabel}</p> : children(data)
}
