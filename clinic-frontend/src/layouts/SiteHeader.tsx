import { Link, NavLink } from 'react-router'
import { Container } from '../components/Container'
import { OpeningStatus } from '../components/OpeningStatus'
import { ToothMark } from '../components/ToothMark'
import { CLINIC, PHONE_LINK } from '../utils/clinic'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/dentists', label: 'Dentists' },
  { to: '/book', label: 'Book' },
  { to: '/blog', label: 'Blog' },
]

const PLAIN_LINK =
  'px-1 border-b-2 border-transparent hover:border-teal aria-[current=page]:border-teal lg:px-3'
const BOOK_LINK =
  'px-2.5 border border-[#6d777b] hover:border-teal hover:bg-teal hover:text-ink aria-[current=page]:border-teal aria-[current=page]:bg-teal aria-[current=page]:text-ink lg:mx-2'

export function SiteHeader() {
  return (
    <>
      <div className="bg-ink-deep text-sm text-[#c9d0d3]">
        <Container className="flex flex-wrap gap-x-7 gap-y-0.5 py-2">
          <span>
            <OpeningStatus />
          </span>
          <span>{CLINIC.address}</span>
          <a href={PHONE_LINK} className="underline underline-offset-4 md:ml-auto">
            {CLINIC.phone}
          </a>
        </Container>
      </div>
      <header className="sticky top-0 z-10 bg-ink text-white">
        <Container className="flex min-h-18 flex-wrap items-center justify-between gap-x-6 pt-3 pb-1.5 lg:py-0">
          <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap">
            <ToothMark className="size-10.5 text-teal" />
            <span className="font-serif text-[23px] leading-tight">
              {CLINIC.shortName}
              <span className="block font-sans text-xs font-medium text-soft">
                Clinic &amp; Implant Center
              </span>
            </span>
          </Link>
          <nav
            aria-label="Main"
            className="flex w-full items-center justify-between lg:w-auto lg:gap-1"
          >
            {LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={`inline-flex min-h-11 items-center text-[13.5px] font-medium lg:text-sm ${to === '/book' ? BOOK_LINK : PLAIN_LINK}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </Container>
      </header>
    </>
  )
}
