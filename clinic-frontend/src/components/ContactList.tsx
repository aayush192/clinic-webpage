import { CLINIC, PHONE_LINK } from '../utils/clinic'
import { DefinitionRow } from './DefinitionRow'

interface ContactListProps {
  hasHours?: boolean
}

export function ContactList({ hasHours = false }: ContactListProps) {
  return (
    <dl>
      <DefinitionRow term="Address">{CLINIC.address}</DefinitionRow>
      <DefinitionRow term="Phone">
        <a href={PHONE_LINK} className="underline underline-offset-4">
          {CLINIC.phone}
        </a>
      </DefinitionRow>
      {hasHours && <DefinitionRow term="Hours">{CLINIC.hoursText}</DefinitionRow>}
      <DefinitionRow term="Reviews">{CLINIC.rating}</DefinitionRow>
      <DefinitionRow term="Map">
        <a
          href={CLINIC.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          Get directions
        </a>
      </DefinitionRow>
    </dl>
  )
}
