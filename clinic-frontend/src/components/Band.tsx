import type { ReactNode } from 'react'
import { Container } from './Container'

const TONES = {
  white: '',
  dark: 'bg-ink text-white',
  pale: 'bg-pale',
}

interface BandProps {
  children: ReactNode
  tone?: keyof typeof TONES
  className?: string
}

/** A full-width stripe of the page. */
export function Band({ children, tone = 'white', className = '' }: BandProps) {
  return (
    <section className={`band ${TONES[tone]}`}>
      <Container className={className}>{children}</Container>
    </section>
  )
}
