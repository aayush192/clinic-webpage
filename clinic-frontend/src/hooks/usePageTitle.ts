import { useEffect } from 'react'
import { CLINIC } from '../utils/clinic'

export function usePageTitle(title: string | null) {
  useEffect(() => {
    document.title = title ? `${title} | ${CLINIC.shortName}` : CLINIC.name
  }, [title])
}
