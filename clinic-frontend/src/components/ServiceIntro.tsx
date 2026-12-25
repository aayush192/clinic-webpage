import { Link } from 'react-router'
import type { ServiceDetail } from '../types/api'
import { bookingLink } from '../utils/bookingLink'
import { getPhoto } from '../utils/photos'

interface ServiceIntroProps {
  service: ServiceDetail
}

export function ServiceIntro({ service }: ServiceIntroProps) {
  return (
    <section className="grid bg-ink text-white md:grid-cols-2">
      <div className="px-4 py-8 md:py-16 md:pr-10 md:pl-[max(24px,calc((100vw-1272px)/2+24px))] lg:py-20">
        <Link to="/services" className="text-link mb-4 text-[#d5dbdd]">
          All services
        </Link>
        <h1>{service.name}</h1>
        <p className="mt-5 text-lg text-[#d5dbdd]">{service.description}</p>
        <dl className="mt-7 flex flex-wrap gap-x-11 gap-y-4">
          <div>
            <dt className="text-sm text-soft">Visits</dt>
            <dd className="font-serif text-[26px] leading-snug">{service.visits}</dd>
          </div>
          <div>
            <dt className="text-sm text-soft">Price</dt>
            <dd className="font-serif text-[26px] leading-snug">Ask the clinic</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <Link to={bookingLink({ service: service.slug })} className="btn">
            Book an appointment
          </Link>
          <a href="#service-dentists" className="btn-ghost">
            See the dentists
          </a>
        </div>
      </div>
      <img
        src={getPhoto(service.slug)}
        alt=""
        width={720}
        height={500}
        className="order-first h-60 w-full object-cover md:order-none md:h-full md:min-h-115"
      />
    </section>
  )
}
