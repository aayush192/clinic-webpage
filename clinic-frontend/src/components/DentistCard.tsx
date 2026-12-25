import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Dentist } from '../types/api'
import { formatWeekdays } from '../utils/clinicTime'
import { ToothMark } from './ToothMark'

interface DentistCardProps {
  dentist: Dentist
  bookTo: string
  buttonLabel: string
  /** One level below the heading that the card sits under. */
  headingLevel?: 2 | 3
  children?: ReactNode
}

export function DentistCard({
  dentist,
  bookTo,
  buttonLabel,
  headingLevel = 3,
  children,
}: DentistCardProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <article className="flex flex-col bg-pale">
      <div className="relative grid aspect-16/10 place-items-start justify-center bg-[#dcedf0] pt-[6%]">
        <ToothMark className="w-24 text-[#3f9dab] md:w-32" />
        <div className="absolute bottom-0 left-0 bg-pale py-3 pr-6 pl-5">
          <Heading className="font-sans text-[19px] leading-snug font-semibold">
            {dentist.name}
          </Heading>
          <p>{dentist.specialty}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 px-5 pt-2 pb-5">
        <div className="text-[15px]">
          <p>{formatWeekdays(dentist.days)}</p>
          {children}
        </div>
        <Link to={bookTo} className="btn mt-auto">
          {buttonLabel}
          <span className="sr-only"> with {dentist.name}</span>
        </Link>
      </div>
    </article>
  )
}
