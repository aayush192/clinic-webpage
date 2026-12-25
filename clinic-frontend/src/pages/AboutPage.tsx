import { Link } from 'react-router'
import { AccentBar } from '../components/AccentBar'
import { Band } from '../components/Band'
import { BulletList } from '../components/BulletList'
import { ContactList } from '../components/ContactList'
import { HoursTable } from '../components/HoursTable'
import { OpeningStatus } from '../components/OpeningStatus'
import { QuestionList } from '../components/QuestionList'
import { usePageTitle } from '../hooks/usePageTitle'
import { CLINIC } from '../utils/clinic'
import { getPhoto } from '../utils/photos'

export function AboutPage() {
  usePageTitle('About the clinic')
  return (
    <>
      <Band>
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h1>About the clinic</h1>
            <AccentBar />
            <p className="mb-4">{CLINIC.intro}</p>
            <p>{CLINIC.approach}</p>
            <h2 className="mt-8">What we treat</h2>
            <BulletList items={CLINIC.treatments} />
          </div>
          <div className="bg-pale p-6 md:p-10">
            <h2 className="text-[32px]">Opening hours</h2>
            <p className="mt-3 font-semibold">
              <OpeningStatus />
            </p>
            <HoursTable />
          </div>
        </div>
        <img
          src={getPhoto('dentist-with-patient')}
          alt="A dentist talking with a smiling patient in the dental chair"
          width={1300}
          height={720}
          loading="lazy"
          className="mt-14 h-auto w-full"
        />
      </Band>
      <Band tone="dark" className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="mb-4">Find us</h2>
          <ContactList />
        </div>
        <div>
          <h2>Ready to visit?</h2>
          <p className="mt-4 text-soft">
            Choose a treatment or a dentist and pick a time that suits you.
          </p>
          <Link to="/book" className="btn mt-5">
            Book an appointment
          </Link>
          <p className="mt-5 text-soft">
            For heavy bleeding, or swelling that makes it hard to breathe or swallow, do not book
            online. Call an ambulance on 102.
          </p>
        </div>
      </Band>
      <Band>
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2>Your first visit</h2>
            <BulletList items={CLINIC.firstVisit} isOrdered />
          </div>
          <div>
            <h2 className="mb-3">Common questions</h2>
            <QuestionList questions={CLINIC.questions} />
          </div>
        </div>
        <p className="mt-10 text-sm text-muted">
          Demo website. Photos are stock images, not this clinic.
        </p>
      </Band>
    </>
  )
}
