import { describe, expect, it } from 'vitest';
import { prisma } from '../src/config/database.js';
import type { AvailabilityDay } from '../src/types/api.js';
import {
  AFTER_WINDOW,
  book,
  get,
  LAST_BOOKABLE_DAY,
  MONDAY,
  SATURDAY,
  setClock,
  SUNDAY,
  useCleanBookings,
  validBooking,
} from './helpers.js';

useCleanBookings();

async function slotsOn(date: string, query = ''): Promise<AvailabilityDay['slots']> {
  const res = await get(`/availability${query}`);
  expect(res.status).toBe(200);
  const days: AvailabilityDay[] = res.body.data;
  return days.find((day) => day.date === date)?.slots ?? [];
}

const slotAt = async (date: string, time: string, query = '') =>
  (await slotsOn(date, query)).find((slot) => slot.time === time);

describe('GET /availability', () => {
  it('returns 14 days from today in clinic time, with Saturday closed', async () => {
    const res = await get('/availability');
    expect(res.body.data).toHaveLength(14);
    expect(res.body.data[0].date).toBe(SUNDAY);
    expect(res.body.data[13].date).toBe(LAST_BOOKABLE_DAY);
    expect(await slotsOn(SATURDAY)).toEqual([]);
  });

  it('uses the clinic date when it is still yesterday in UTC', async () => {
    setClock(new Date('2027-01-03T18:30:00Z')); // Monday 00:15 at the clinic
    const res = await get('/availability');
    expect(res.body.data[0].date).toBe(MONDAY);
  });

  it('merges dentists and filters by dentist', async () => {
    expect(await slotAt(SUNDAY, '14:00')).toEqual({
      time: '14:00',
      status: 'open',
      doctorSlugs: ['kamal-pandey', 'ujjwal-ratna-tamrakar'],
    });
    expect((await slotsOn(SUNDAY, '?doctor=ujjwal-ratna-tamrakar')).map((slot) => slot.time)).toEqual([
      '10:30', '12:30', '14:00', '16:00', '17:30',
    ]);
    expect(await slotsOn(MONDAY, '?doctor=ujjwal-ratna-tamrakar&service=braces')).toEqual([]);
  });

  it('marks times that have started as passed', async () => {
    setClock(new Date('2027-01-03T06:15:00Z')); // 12:00 at the clinic
    expect(await slotAt(SUNDAY, '12:00')).toMatchObject({ status: 'passed', doctorSlugs: [] });
    expect(await slotAt(SUNDAY, '12:30')).toMatchObject({ status: 'open' });
    expect(await slotAt(MONDAY, '10:00')).toMatchObject({ status: 'open' });
  });

  it('rejects unknown and malformed filters', async () => {
    expect((await get('/availability?service=nope')).status).toBe(404);
    expect((await get('/availability?doctor=nope')).status).toBe(404);
    expect((await get('/availability?doctor=a&doctor=b')).status).toBe(400);
  });

  it('rejects a dentist who does not offer the service', async () => {
    const doctor = { slug: 'kamal-pandey' };
    await prisma.doctor.update({ where: doctor, data: { services: { disconnect: { slug: 'braces' } } } });
    try {
      const res = await get('/availability?service=braces&doctor=kamal-pandey');
      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
      expect((await book(validBooking)).status).toBe(422);
    } finally {
      await prisma.doctor.update({ where: doctor, data: { services: { connect: { slug: 'braces' } } } });
    }
  });
});

describe('POST /appointments', () => {
  it('books a time and then shows it as booked', async () => {
    const res = await book({ ...validBooking, notes: 'Front tooth' });
    expect(res.status).toBe(201);
    expect(res.body.data).toEqual({
      reference: expect.stringMatching(/^LOTUS-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/),
      serviceName: 'Braces',
      doctorName: 'Dr. Kamal Pandey',
      date: SUNDAY,
      time: '10:00',
    });
    expect(await slotAt(SUNDAY, '10:00')).toEqual({ time: '10:00', status: 'booked', doctorSlugs: [] });
    expect(await prisma.appointment.findFirst()).toMatchObject({ patientName: 'Test Patient', notes: 'Front tooth' });
  });

  it('books a dentist without a service', async () => {
    const res = await book({ ...validBooking, serviceSlug: undefined });
    expect(res.status).toBe(201);
    expect(res.body.data.serviceName).toBeNull();
  });

  it('refuses a time that is already booked', async () => {
    await book(validBooking);
    const res = await book({ ...validBooking, serviceSlug: 'dentures' });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('SLOT_TAKEN');
  });

  it('gives any-dentist bookings to the next dentist, then refuses', async () => {
    const anyDentist = { ...validBooking, doctorSlug: undefined, time: '14:00' };
    const names = [];
    for (let i = 0; i < 2; i += 1) {
      names.push((await book(anyDentist)).body.data.doctorName);
    }
    expect(names).toEqual(['Dr. Kamal Pandey', 'Dr. Ujjwal Ratna Tamrakar']);
    expect((await book(anyDentist)).status).toBe(409);
  });

  it('accepts one booking when many arrive at once for the same dentist', async () => {
    const results = await Promise.all(Array.from({ length: 12 }, () => book(validBooking)));
    const statuses = results.map((res) => res.status).sort();
    expect(statuses).toEqual([201, ...Array.from({ length: 11 }, () => 409)]);
    expect(await prisma.appointment.count()).toBe(1);
  });

  it('fills each dentist once when many any-dentist bookings arrive at once', async () => {
    const body = { ...validBooking, doctorSlug: undefined, time: '14:00' };
    const results = await Promise.all(Array.from({ length: 12 }, () => book(body)));
    expect(results.filter((res) => res.status === 201)).toHaveLength(2);
    expect(results.filter((res) => res.status === 409)).toHaveLength(10);
  });

  it.each([
    ['Saturday', { date: SATURDAY }],
    ['a past day', { date: '2027-01-01' }],
    ['a day after the window', { date: AFTER_WINDOW }],
    ['a time nobody works', { time: '10:15' }],
    ['a day the dentist is away', { doctorSlug: 'ujjwal-ratna-tamrakar', date: MONDAY, time: '10:30' }],
  ])('refuses %s', async (_name, change) => {
    const res = await book({ ...validBooking, ...change });
    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe('SLOT_UNAVAILABLE');
  });

  it('refuses a time that has started today and accepts the last day', async () => {
    setClock(new Date('2027-01-03T04:15:00Z')); // 10:00 at the clinic
    expect((await book(validBooking)).status).toBe(422);
    expect((await book({ ...validBooking, date: '2027-01-15' })).status).toBe(201);
  });

  it.each([
    ['no service or dentist', { serviceSlug: undefined, doctorSlug: undefined }, 'serviceSlug'],
    ['a date that does not exist', { date: '2027-02-30' }, 'date'],
    ['a bad time', { time: '25:00' }, 'time'],
    ['a blank name', { patientName: '   ' }, 'patientName'],
    ['a name with no letters', { patientName: '12 --' }, 'patientName'],
    ['an invisible name', { patientName: '\u200d\u200d' }, 'patientName'],
    ['a name with a null character', { patientName: 'Te\0st' }, 'patientName'],
    ['a short phone', { phone: '123' }, 'phone'],
    ['a phone with no digits', { phone: '--------' }, 'phone'],
    ['long notes', { notes: 'x'.repeat(501) }, 'notes'],
    ['notes with a null character', { notes: 'a\0b' }, 'notes'],
    ['an unknown key', { status: 'confirmed' }, 'body'],
  ])('rejects %s', async (_name, change, field) => {
    const res = await book({ ...validBooking, ...change });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details.map((detail: { field: string }) => detail.field)).toContain(field);
    expect(await prisma.appointment.count()).toBe(0);
  });

  it.each([undefined, 5, null])('explains fields that are %s in plain words', async (value) => {
    const fields = { date: value, time: value, patientName: value, phone: value };
    const res = await book({ ...validBooking, ...fields });
    expect(res.status).toBe(400);
    expect(res.body.error.details).toEqual([
      { field: 'date', message: 'Use a real date in the form YYYY-MM-DD.' },
      { field: 'time', message: 'Use a time in the form HH:MM.' },
      { field: 'patientName', message: 'Enter your full name.' },
      { field: 'phone', message: 'Enter a phone number, for example 9800000000.' },
    ]);
  });

  it('explains optional fields and bodies of the wrong type in plain words', async () => {
    const wrongTypes = await book({ ...validBooking, serviceSlug: 5, doctorSlug: 5, notes: 5 });
    const wrongBody = await book([]);
    expect(wrongTypes.status).toBe(400);
    expect(wrongTypes.body.error.details).toHaveLength(3);
    expect(wrongBody.status).toBe(400);
    expect(JSON.stringify([wrongTypes.body, wrongBody.body])).not.toContain('Invalid input');
  });

  it('accepts a Nepali name with a zero-width joiner', async () => {
    const patientName = 'गर्\u200dयो श्रेष्ठ';
    expect((await book({ ...validBooking, patientName })).status).toBe(201);
    expect(await prisma.appointment.findFirst()).toMatchObject({ patientName });
  });

  it.each([
    ['9800000000', '9800000000'],
    ['+977 980-000-0000', '9800000000'],
    ['977 (980) 0000000', '9800000000'],
    ['+977-1-4412345', '+97714412345'],
    ['9779800000', '9779800000'],
    ['+1 (415) 555-0100', '+14155550100'],
    ['01-4412345', '014412345'],
  ])('stores the phone %s as %s', async (phone, stored) => {
    expect((await book({ ...validBooking, phone })).status).toBe(201);
    expect(await prisma.appointment.findFirst()).toMatchObject({ phone: stored });
  });

  it('answers 404 for an unknown service or dentist', async () => {
    expect((await book({ ...validBooking, serviceSlug: 'nope' })).status).toBe(404);
    expect((await book({ ...validBooking, doctorSlug: 'nope' })).status).toBe(404);
  });
});
