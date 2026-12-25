import type { Question } from '../types/api'

export interface OpeningHours {
  open: string
  close: string
}

interface Clinic {
  name: string
  shortName: string
  address: string
  phone: string
  mapUrl: string
  rating: string
  hoursText: string
  /** Sunday first. Null means closed. */
  hours: (OpeningHours | null)[]
  intro: string
  approach: string
  treatments: string[]
  firstVisit: string[]
  questions: Question[]
}

const WORKDAY: OpeningHours = { open: '10:00', close: '18:30' }
const PHONE = '984-9943087'

// Name, address, phone, hours and rating are from the clinic's Google Maps listing (25 December 2026).
export const CLINIC: Clinic = {
  name: 'Lotus Orodental Clinic & Implant Center',
  shortName: 'Lotus Orodental',
  address: 'Basundhara Chauki, Bishal Bhawan, 2nd floor, Kathmandu',
  phone: PHONE,
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Lotus+Orodental+Clinic+%26+Implant+Center+Basundhara+Kathmandu',
  rating: '5.0 from 9 Google reviews (December 2026)',
  hoursText: `Sunday to Friday, ${WORKDAY.open} to ${WORKDAY.close}. Closed Saturday.`,
  hours: [WORKDAY, WORKDAY, WORKDAY, WORKDAY, WORKDAY, WORKDAY, null],
  intro:
    'Lotus Orodental is a dental clinic and implant center in Bishal Bhawan, Basundhara Chauki, on the 2nd floor.',
  approach:
    'We fill, repair, straighten and replace teeth. Your dentist checks first, then explains the choices before any treatment starts.',
  treatments: [
    'Missing teeth: implants, bridges and dentures',
    'Crooked teeth: metal braces, ceramic braces and aligners',
    'Painful or decayed teeth: fillings, root canal treatment and extraction',
  ],
  firstVisit: [
    'Tell the dentist what is bothering you, and how long it has.',
    'Bring any old dental X-rays and a list of your medicines.',
    'The dentist checks your teeth, explains the choices and plans the treatment with you.',
  ],
  questions: [
    {
      question: 'When is the clinic open?',
      answer: `Sunday to Friday, ${WORKDAY.open} to ${WORKDAY.close}. It is closed on Saturday. Hours can change on public holidays, so call first.`,
    },
    {
      question: 'How do I change my appointment?',
      answer: `Call the clinic on ${PHONE} and ask for another time.`,
    },
    {
      question: 'How much will my treatment cost?',
      answer:
        'It depends on what your teeth need. Ask the clinic for the price before treatment starts.',
    },
  ],
}

export const PHONE_LINK = `tel:${CLINIC.phone.replace(/\D/g, '')}`
