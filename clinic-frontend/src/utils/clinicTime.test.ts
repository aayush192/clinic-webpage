import { describe, expect, it } from 'vitest'
import { getClinicMoment, getOpeningStatus } from './clinicTime'

const statusAt = (utc: string) => getOpeningStatus(getClinicMoment(new Date(utc)))

describe('getOpeningStatus', () => {
  it.each([
    ['Friday 10:00', '2026-12-25T04:15:00Z', 'Open now, until 18:30'],
    ['Friday 09:59', '2026-12-25T04:14:00Z', 'Closed now, opens today at 10:00'],
    ['Friday 18:30', '2026-12-25T12:45:00Z', 'Closed now, opens Sunday at 10:00'],
    ['Saturday noon', '2026-12-26T06:15:00Z', 'Closed now, opens Sunday at 10:00'],
    ['Sunday night', '2026-12-27T15:00:00Z', 'Closed now, opens Monday at 10:00'],
  ])('is right on %s in Nepal', (_label, utc, expected) => {
    expect(statusAt(utc)).toBe(expected)
  })

  it('uses the Nepal date just after midnight there', () => {
    expect(getClinicMoment(new Date('2026-12-25T18:20:00Z'))).toEqual({
      date: '2026-12-26',
      time: '00:05',
      weekday: 6,
    })
  })
})
