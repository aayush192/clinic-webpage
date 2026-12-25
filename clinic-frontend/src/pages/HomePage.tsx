import { useCallback } from 'react'
import { AboutTeaser } from '../components/AboutTeaser'
import { AsyncContent } from '../components/AsyncContent'
import { Band } from '../components/Band'
import { Hero } from '../components/Hero'
import { HomeDentists } from '../components/HomeDentists'
import { PostTiles } from '../components/PostTiles'
import { QuickBooking } from '../components/QuickBooking'
import { SectionHeading } from '../components/SectionHeading'
import { SectionLabel } from '../components/SectionLabel'
import { ServiceTiles } from '../components/ServiceTiles'
import { VisitClinic } from '../components/VisitClinic'
import { useApi } from '../hooks/useApi'
import { usePageTitle } from '../hooks/usePageTitle'
import { getAvailability, getDentists, getServices } from '../services/catalogue'
import { getPosts } from '../services/posts'

const HOME_POSTS = 3

export function HomePage() {
  usePageTitle(null)
  const services = useApi(getServices)
  const dentists = useApi(getDentists)
  const availability = useApi(getAvailability)
  const posts = useApi(useCallback((signal: AbortSignal) => getPosts(1, HOME_POSTS, signal), []))
  return (
    <>
      <Hero />
      <div className="bg-ink">
        <QuickBooking
          services={services.data}
          dentists={dentists.data}
          availability={availability.data}
        />
      </div>
      <Band tone="dark">
        <SectionLabel>Services</SectionLabel>
        <SectionHeading
          title="What we can help with"
          text="Choose a treatment to read what happens and why it helps."
          link={{ to: '/services', label: 'All services' }}
        />
        <AsyncContent
          state={services}
          loadingLabel="Loading services…"
          emptyLabel="No services are listed yet. Please call the clinic."
          isEmpty={(list) => list.length === 0}
        >
          {(list) => <ServiceTiles services={list} />}
        </AsyncContent>
      </Band>
      <AboutTeaser />
      <HomeDentists dentists={dentists} availability={availability.data} />
      <Band tone="dark">
        <SectionLabel>Dental blog</SectionLabel>
        <SectionHeading title="Good to know" link={{ to: '/blog', label: 'All articles' }} />
        <AsyncContent
          state={posts}
          loadingLabel="Loading articles…"
          emptyLabel="No articles yet. Please come back soon."
          isEmpty={({ posts: list }) => list.length === 0}
        >
          {({ posts: list }) => <PostTiles posts={list} />}
        </AsyncContent>
      </Band>
      <VisitClinic />
    </>
  )
}
