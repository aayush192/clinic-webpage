import { useClinicNow } from '../hooks/useClinicNow'
import { CLINIC } from '../utils/clinic'
import { WEEKDAYS } from '../utils/clinicTime'

export function HoursTable() {
  const { weekday: today } = useClinicNow()
  return (
    <table className="mt-3 w-full border-collapse">
      <caption className="sr-only">Opening hours by day</caption>
      <tbody>
        {WEEKDAYS.map((name, day) => {
          const hours = CLINIC.hours[day]
          return (
            <tr
              key={name}
              className={`border-b border-pale-line ${day === today ? 'bg-ink text-white' : ''}`}
            >
              <th scope="row" className="px-2.5 py-3 text-left font-normal">
                {day === today ? `${name} (today)` : name}
              </th>
              <td className="px-2.5 py-3 text-right">
                {hours ? `${hours.open} to ${hours.close}` : 'Closed'}
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
