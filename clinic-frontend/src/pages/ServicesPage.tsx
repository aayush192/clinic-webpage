import { useState } from 'react'
import { AsyncContent } from '../components/AsyncContent'
import { Band } from '../components/Band'
import { ChipGroup } from '../components/ChipGroup'
import { ServiceTiles } from '../components/ServiceTiles'
import { useApi } from '../hooks/useApi'
import { usePageTitle } from '../hooks/usePageTitle'
import { getServices } from '../services/catalogue'
import type { Service } from '../types/api'

const ALL = ''

function FilteredServices({ services }: { services: Service[] }) {
  const [category, setCategory] = useState(ALL)
  const categories = [...new Set(services.map((service) => service.category))]
  return (
    <>
      <ChipGroup
        label="Filter services"
        chips={[
          { value: ALL, label: 'All' },
          ...categories.map((name) => ({ value: name, label: name })),
        ]}
        selected={category}
        onSelect={setCategory}
      />
      <ServiceTiles services={services} category={category} />
    </>
  )
}

export function ServicesPage() {
  usePageTitle('Services')
  const services = useApi(getServices)
  return (
    <Band>
      <h1>Services</h1>
      <p className="mt-4">
        Choose a treatment to read what happens, why it helps and how to prepare.
      </p>
      <AsyncContent
        state={services}
        loadingLabel="Loading services…"
        emptyLabel="No services are listed yet. Please call the clinic."
        isEmpty={(list) => list.length === 0}
      >
        {(list) => <FilteredServices services={list} />}
      </AsyncContent>
    </Band>
  )
}
