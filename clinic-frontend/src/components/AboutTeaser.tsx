import { Link } from 'react-router'
import { CLINIC } from '../utils/clinic'
import { getPhoto } from '../utils/photos'
import { AccentBar } from './AccentBar'
import { Band } from './Band'
import { OpeningStatus } from './OpeningStatus'
import { SectionLabel } from './SectionLabel'

export function AboutTeaser() {
  return (
    <Band>
      <SectionLabel>About us</SectionLabel>
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <h2>Your dentist in Basundhara.</h2>
          <AccentBar />
          <p className="mb-4">{CLINIC.intro}</p>
          <p>{CLINIC.approach}</p>
          <Link to="/about" className="btn-ghost mt-8">
            More about the clinic
          </Link>
        </div>
        <div className="relative">
          <img
            src={getPhoto('treatment-room')}
            alt="A bright dental treatment room"
            width={900}
            height={680}
            loading="lazy"
            className="h-auto w-full"
          />
          <p className="absolute bottom-0 left-0 bg-teal px-5.5 py-3.5 font-semibold">
            <OpeningStatus />
          </p>
        </div>
      </div>
    </Band>
  )
}
