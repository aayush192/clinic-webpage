import { useClinicNow } from '../hooks/useClinicNow'
import { getOpeningStatus } from '../utils/clinicTime'

export function OpeningStatus() {
  return <>{getOpeningStatus(useClinicNow())}</>
}
