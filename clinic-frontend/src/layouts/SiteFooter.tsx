import { Link } from 'react-router'
import { Container } from '../components/Container'
import { CLINIC, PHONE_LINK } from '../utils/clinic'

const LINKS = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/dentists', label: 'Dentists' },
  { to: '/book', label: 'Book an appointment' },
  { to: '/blog', label: 'Dental blog' },
]

const HEADING = 'mb-2 text-base font-semibold text-white'

export function SiteFooter() {
  return (
    <footer className="bg-ink-deep pt-16 pb-10 text-soft">
      <Container className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-[26px] leading-snug text-white">{CLINIC.name}</p>
          <p className="mt-2">Dental care in Basundhara, Kathmandu.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className={`font-sans ${HEADING}`}>Pages</h2>
          {LINKS.map(({ to, label }) => (
            <Link key={to} to={to} className="block py-1.5 text-white hover:underline">
              {label}
            </Link>
          ))}
        </nav>
        <div>
          <h2 className={`font-sans ${HEADING}`}>Contact</h2>
          <p>{CLINIC.address}</p>
          <a href={PHONE_LINK} className="block py-1.5 text-white underline underline-offset-4">
            {CLINIC.phone}
          </a>
          <a
            href={CLINIC.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block py-1.5 text-white underline underline-offset-4"
          >
            Get directions
          </a>
        </div>
        <div>
          <h2 className={`font-sans ${HEADING}`}>Opening hours</h2>
          <p>{CLINIC.hoursText}</p>
        </div>
      </Container>
    </footer>
  )
}
