import { useCallback, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { AsyncContent } from '../components/AsyncContent'
import { Band } from '../components/Band'
import { Booking } from '../components/booking/Booking'
import { useApi } from '../hooks/useApi'
import { usePageTitle } from '../hooks/usePageTitle'
import { getDentists, getServices } from '../services/catalogue'

export function BookPage() {
  usePageTitle('Book an appointment')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [query] = useSearchParams()
  const options = useApi(
    useCallback(async (signal: AbortSignal) => {
      const [services, dentists] = await Promise.all([getServices(signal), getDentists(signal)])
      return { services, dentists }
    }, []),
  )
  const focusHeading = () => headingRef.current?.focus()

  return (
    <Band>
      <h1 ref={headingRef} tabIndex={-1} className="outline-none">
        Book an appointment
      </h1>
      <AsyncContent
        state={options}
        loadingLabel="Loading services and dentists…"
        emptyLabel="Online booking is not available yet. Please call the clinic."
        isEmpty={({ services, dentists }) => services.length === 0 || dentists.length === 0}
      >
        {({ services, dentists }) => (
          <Booking
            key={query.toString()}
            services={services}
            dentists={dentists}
            preset={{
              service: query.get('service'),
              dentist: query.get('dentist'),
              date: query.get('date'),
              time: query.get('time'),
            }}
            onStartAgain={focusHeading}
          />
        )}
      </AsyncContent>
    </Band>
  )
}
