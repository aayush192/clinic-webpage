export interface Service {
  slug: string
  name: string
  category: string
  visits: string
  description: string
}

export interface ServiceStep {
  title: string
  text: string
}

export interface Question {
  question: string
  answer: string
}

export interface Dentist {
  slug: string
  name: string
  specialty: string
  about: string
  /** Weekdays, where 0 is Sunday. */
  days: number[]
  times: string[]
  services: Pick<Service, 'slug' | 'name'>[]
}

export interface ServiceDetail extends Service {
  what: string[]
  why: string[]
  who: string
  steps: ServiceStep[]
  before: string[]
  after: string[]
  faq: Question[]
  doctors: Dentist[]
}

export type SlotStatus = 'open' | 'booked' | 'passed'

export interface Slot {
  time: string
  status: SlotStatus
  /** Dentists who are still open at this time. */
  doctorSlugs: string[]
}

export interface DayAvailability {
  date: string
  slots: Slot[]
}

export interface AppointmentRequest {
  serviceSlug?: string
  doctorSlug?: string
  date: string
  time: string
  patientName: string
  phone: string
  notes?: string
}

export interface AppointmentConfirmation {
  reference: string
  serviceName: string | null
  doctorName: string
  date: string
  time: string
}

export interface PostSummary {
  slug: string
  title: string
  excerpt: string
  publishedAt: string
}

export interface Post extends PostSummary {
  body: string[]
}

export interface PostPage {
  posts: PostSummary[]
  total: number
}

export interface FieldProblem {
  field: string
  message: string
}
