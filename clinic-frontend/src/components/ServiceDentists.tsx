import { useApi } from '../hooks/useApi'
import { useClinicNow } from '../hooks/useClinicNow'
import { getAvailability } from '../services/catalogue'
import type { ServiceDetail } from '../types/api'
import { bookingLink } from '../utils/bookingLink'
import { Container } from './Container'
import { DentistCard } from './DentistCard'
import { TileGrid } from './TileGrid'
import { NextOpening } from './NextOpening'

interface ServiceDentistsProps {
  service: ServiceDetail
}

export function ServiceDentists({ service }: ServiceDentistsProps) {
  const availability = useApi(getAvailability)
  const { date: today } = useClinicNow()
  return (
    <section
      id="service-dentists"
      tabIndex={-1}
      aria-labelledby="service-dentists-title"
      className="scroll-mt-20 pb-[clamp(56px,8vw,112px)] outline-none"
    >
      <Container>
        <h2 id="service-dentists-title">Dentists for {service.name.toLowerCase()}</h2>
        <p className="mt-3 mb-9">Choose a dentist to see their details and book a time.</p>
        {service.doctors.length === 0 && (
          <p>No dentist is listed for this service yet. Please call the clinic.</p>
        )}
        <TileGrid>
          {service.doctors.map((dentist) => (
            <DentistCard
              key={dentist.slug}
              dentist={dentist}
              bookTo={bookingLink({ service: service.slug, dentist: dentist.slug })}
              buttonLabel="See details and book"
            >
              <NextOpening days={availability.data} dentist={dentist} today={today} />
            </DentistCard>
          ))}
        </TileGrid>
      </Container>
    </section>
  )
}
