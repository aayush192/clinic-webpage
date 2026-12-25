import type { Dentist } from '../../types/api'
import { formatWeekdays } from '../../utils/clinicTime'
import { DefinitionRow } from '../DefinitionRow'
import { ToothMark } from '../ToothMark'

interface DentistDetailsProps {
  dentist: Dentist
}

export function DentistDetails({ dentist }: DentistDetailsProps) {
  return (
    <div className="bg-pale lg:grid lg:grid-cols-[170px_minmax(0,1fr)]">
      <div className="grid place-items-center bg-[#dcedf0] py-6 text-[#3f9dab]">
        <ToothMark className="w-24" />
      </div>
      <div className="px-5 py-5">
        <h2 className="font-serif text-[26px] font-normal">{dentist.name}</h2>
        <p className="mb-3 text-sm text-muted">{dentist.specialty}</p>
        <p>{dentist.about}</p>
        <dl className="mt-2 text-[15px]">
          <DefinitionRow term="Days">{formatWeekdays(dentist.days)}</DefinitionRow>
          <DefinitionRow term="Times">{dentist.times.join(', ')}</DefinitionRow>
          <DefinitionRow term="Services">
            {dentist.services.map(({ name }) => name).join(', ')}
          </DefinitionRow>
        </dl>
      </div>
    </div>
  )
}
