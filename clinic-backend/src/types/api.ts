export interface ServiceSummary {
  slug: string;
  name: string;
  category: string;
  visits: string;
  description: string;
}

export interface DoctorDetails {
  slug: string;
  name: string;
  specialty: string;
  about: string;
  /** 0 is Sunday. */
  days: number[];
  times: string[];
  services: { slug: string; name: string }[];
}

export interface ServiceDetails extends ServiceSummary {
  what: string[];
  why: string[];
  who: string;
  steps: { title: string; text: string }[];
  before: string[];
  after: string[];
  faq: { question: string; answer: string }[];
  doctors: DoctorDetails[];
}

export type SlotStatus = 'open' | 'booked' | 'passed';

export interface AvailabilitySlot {
  time: string;
  status: SlotStatus;
  /** Dentists who can still be booked at this time. */
  doctorSlugs: string[];
}

export interface AvailabilityDay {
  date: string;
  slots: AvailabilitySlot[];
}

export interface AppointmentConfirmation {
  reference: string;
  serviceName: string | null;
  doctorName: string;
  date: string;
  time: string;
}

export interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
}

export interface PostDetails extends PostSummary {
  body: string[];
}

export interface PageMeta {
  page: number;
  pageSize: number;
  total: number;
}
