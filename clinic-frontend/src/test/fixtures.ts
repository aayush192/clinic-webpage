import type { DayAvailability, Dentist, Service, ServiceDetail } from '../types/api'

export const service: Service = {
  slug: 'braces',
  name: 'Braces',
  category: 'Straighten teeth',
  visits: 'Often 1 to 2 years',
  description: 'Metal or ceramic braces to straighten teeth.',
}

const makeDentist = (slug: string, name: string, times: string[]): Dentist => ({
  slug,
  name,
  specialty: 'Dentist',
  about: 'About this dentist.',
  days: [0, 1, 2, 3, 4, 5],
  times,
  services: [{ slug: service.slug, name: service.name }],
})

export const dentists = [
  makeDentist('dentist-a', 'Dr. A', ['10:00', '11:00']),
  makeDentist('dentist-b', 'Dr. B', ['11:00', '12:00']),
]

export const serviceDetail: ServiceDetail = {
  ...service,
  what: ['Braces move teeth.'],
  why: ['Straight teeth are easier to clean.'],
  who: 'Teenagers and adults.',
  steps: [{ title: 'Check', text: 'The dentist checks your teeth.' }],
  before: ['Brush well.'],
  after: ['Avoid sticky food.'],
  faq: [{ question: 'Does it hurt?', answer: 'A little at first.' }],
  doctors: dentists,
}

// 27 December 2026 is a Sunday.
export const availability: DayAvailability[] = [
  { date: '2026-12-26', slots: [] },
  {
    date: '2026-12-27',
    slots: [
      { time: '10:00', status: 'open', doctorSlugs: ['dentist-a'] },
      { time: '11:00', status: 'open', doctorSlugs: ['dentist-b'] },
      { time: '12:00', status: 'booked', doctorSlugs: [] },
    ],
  },
]
