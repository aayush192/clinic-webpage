import { Link } from 'react-router'
import { AccentBar } from './AccentBar'
import { Band } from './Band'
import { ContactList } from './ContactList'

export function VisitClinic() {
  return (
    <Band className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <div>
        <h2>Visit the clinic</h2>
        <AccentBar />
        <p>Come in during opening hours, or book a time first so you wait less.</p>
        <Link to="/book" className="btn mt-8">
          Book an appointment
        </Link>
        <p className="mt-6 text-sm text-muted">
          Demo website. Appointment times are samples, and photos are stock images, not this clinic.
        </p>
      </div>
      <ContactList hasHours />
    </Band>
  )
}
