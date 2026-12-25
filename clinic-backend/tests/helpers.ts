import type { Express } from 'express';
import request from 'supertest';
import { afterAll, afterEach, beforeEach, vi } from 'vitest';
import { createApp } from '../src/app.js';
import { prisma } from '../src/config/database.js';

export const API = '/api/v1';
/** Sunday 3 January 2027, 09:00 at the clinic (03:15 UTC), before the first appointment. */
export const SUNDAY_MORNING = new Date('2027-01-03T03:15:00Z');
export const SUNDAY = '2027-01-03';
export const MONDAY = '2027-01-04';
export const SATURDAY = '2027-01-09';
export const LAST_BOOKABLE_DAY = '2027-01-16';
export const AFTER_WINDOW = '2027-01-17';

export const app: Express = createApp({ rateLimitMax: 10_000, bookingRateLimitMax: 10_000 });

export const setClock = (now: Date): void => {
  vi.setSystemTime(now);
};

/** Each test starts with no appointments and the clinic clock at SUNDAY_MORNING. */
export function useCleanBookings(): void {
  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: SUNDAY_MORNING });
    await prisma.appointment.deleteMany();
  });
  afterEach(() => {
    vi.useRealTimers();
  });
  afterAll(async () => {
    await prisma.$disconnect();
  });
}

export const validBooking = {
  serviceSlug: 'braces',
  doctorSlug: 'kamal-pandey',
  date: SUNDAY,
  time: '10:00',
  patientName: 'Test Patient',
  phone: '9800000000',
};

export const book = (body: object) => request(app).post(`${API}/appointments`).send(body);
export const get = (path: string) => request(app).get(`${API}${path}`);
