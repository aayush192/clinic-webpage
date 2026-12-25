import type { ApiState } from '../hooks/useApi'
import { useClinicNow } from '../hooks/useClinicNow'
import type { DayAvailability, Dentist } from '../types/api'
import { bookingLink } from '../utils/bookingLink'
import { formatRelativeDay } from '../utils/clinicTime'
import { findNextOpening } from '../utils/openings'
import { AsyncContent } from './AsyncContent'
import { Container } from './Container'
import { DentistCard } from './DentistCard'
import { TileGrid } from './TileGrid'
import { SectionHeading } from './SectionHeading'
import { SectionLabel } from './SectionLabel'

interface HomeDentistsProps {
  dentists: ApiState<Dentist[]>
  availability: DayAvailability[] | null
}

export function HomeDentists({ dentists, availability }: HomeDentistsProps) {
  const { date: today } = useClinicNow()
  const renderCard = (dentist: Dentist) => {
    const next = availability && findNextOpening(availability, [dentist])
    return (
      <DentistCard
        key={dentist.slug}
        dentist={dentist}
        bookTo={bookingLink({ dentist: dentist.slug, date: next?.date, time: next?.time })}
        buttonLabel={
          next ? `Book ${formatRelativeDay(next.date, today)}, ${next.time}` : 'Book an appointment'
        }
      />
    )
  }
  return (
    <section className="pb-[clamp(56px,8vw,112px)]">
      <Container>
        <SectionLabel>Our dentists</SectionLabel>
        <SectionHeading
          title="Choose your dentist"
          link={{ to: '/dentists', label: 'All dentists' }}
        />
        <AsyncContent
          state={dentists}
          loadingLabel="Loading dentists…"
          emptyLabel="No dentists are listed yet. Please call the clinic."
          isEmpty={(list) => list.length === 0}
        >
          {(list) => <TileGrid>{list.map(renderCard)}</TileGrid>}
        </AsyncContent>
      </Container>
    </section>
  )
}
