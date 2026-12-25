import { useEffect, useState } from 'react'
import { type ClinicMoment, getClinicMoment } from '../utils/clinicTime'

/** The clinic's current day and time, updated every minute. */
export function useClinicNow(): ClinicMoment {
  const [now, setNow] = useState(() => getClinicMoment(new Date()))

  useEffect(() => {
    const timer = window.setInterval(() => setNow(getClinicMoment(new Date())), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return now
}
