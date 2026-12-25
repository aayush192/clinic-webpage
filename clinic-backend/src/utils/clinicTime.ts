import { CLINIC_TIME_ZONE } from '../constants/booking.js';

const DAY_MS = 24 * 60 * 60 * 1000;

const dateFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: CLINIC_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const timeFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: CLINIC_TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export interface ClinicMoment {
  date: string;
  time: string;
}

/** The current date and time at the clinic, wherever the server runs. */
export function clinicNow(): ClinicMoment {
  const now = new Date();
  return { date: dateFormat.format(now), time: timeFormat.format(now) };
}

/** Database dates have no time zone, so UTC midnight stands for the calendar day. */
export const toDbDate = (date: string): Date => new Date(`${date}T00:00:00.000Z`);
export const fromDbDate = (date: Date): string => date.toISOString().slice(0, 10);

export const addDays = (date: string, days: number): string =>
  fromDbDate(new Date(toDbDate(date).getTime() + days * DAY_MS));

/** 0 is Sunday. */
export const weekdayOf = (date: string): number => toDbDate(date).getUTCDay();

export const hasPassed = (date: string, time: string, now: ClinicMoment): boolean =>
  date < now.date || (date === now.date && time <= now.time);
