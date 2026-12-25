import { AsyncContent } from '../components/AsyncContent'
import { Band } from '../components/Band'
import { DentistCard } from '../components/DentistCard'
import { TileGrid } from '../components/TileGrid'
import { useApi } from '../hooks/useApi'
import { usePageTitle } from '../hooks/usePageTitle'
import { getDentists } from '../services/catalogue'
import { bookingLink } from '../utils/bookingLink'

export function DentistsPage() {
  usePageTitle('Our dentists')
  const dentists = useApi(getDentists)
  return (
    <Band>
      <h1>Our dentists</h1>
      <p className="mt-4 mb-9">
        Pick a dentist to book one of their open times. Times shown are samples for the demo.
      </p>
      <AsyncContent
        state={dentists}
        loadingLabel="Loading dentists…"
        emptyLabel="No dentists are listed yet. Please call the clinic."
        isEmpty={(list) => list.length === 0}
      >
        {(list) => (
          <TileGrid>
            {list.map((dentist) => (
              <DentistCard
                key={dentist.slug}
                dentist={dentist}
                bookTo={bookingLink({ dentist: dentist.slug })}
                buttonLabel="Book an appointment"
                headingLevel={2}
              >
                <p>{dentist.times.join(', ')}</p>
              </DentistCard>
            ))}
          </TileGrid>
        )}
      </AsyncContent>
    </Band>
  )
}
