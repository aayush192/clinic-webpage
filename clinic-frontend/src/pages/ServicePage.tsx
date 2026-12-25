import { useCallback } from 'react'
import { useParams } from 'react-router'
import { AsyncContent } from '../components/AsyncContent'
import { Band } from '../components/Band'
import { MissingPage } from '../components/MissingPage'
import { ServiceDentists } from '../components/ServiceDentists'
import { ServiceExplanation } from '../components/ServiceExplanation'
import { ServiceIntro } from '../components/ServiceIntro'
import { QuestionList } from '../components/QuestionList'
import { useApi } from '../hooks/useApi'
import { usePageTitle } from '../hooks/usePageTitle'
import { getService } from '../services/catalogue'
import type { ServiceDetail } from '../types/api'

function ServiceContent({ service }: { service: ServiceDetail }) {
  return (
    <>
      <ServiceIntro service={service} />
      <ServiceExplanation service={service} />
      <ServiceDentists service={service} />
      <Band tone="pale" className="grid gap-8 md:grid-cols-2 md:gap-16">
        <h2>Common questions</h2>
        <div>
          <QuestionList questions={service.faq} />
          <p className="mt-6 text-sm text-muted">
            This is general information and does not replace advice from your dentist. In an
            emergency, call an ambulance on 102.
          </p>
        </div>
      </Band>
    </>
  )
}

export function ServicePage() {
  const { slug = '' } = useParams()
  const service = useApi(useCallback((signal: AbortSignal) => getService(slug, signal), [slug]))
  usePageTitle(service.data?.name ?? 'Services')

  if (service.isMissing) {
    return <MissingPage text="We could not find this service." />
  }
  if (service.data) {
    return <ServiceContent service={service.data} />
  }
  return (
    <Band>
      <AsyncContent state={service} loadingLabel="Loading service…">
        {() => null}
      </AsyncContent>
    </Band>
  )
}
