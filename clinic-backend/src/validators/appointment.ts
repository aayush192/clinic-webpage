import { z } from 'zod';
import { slugSchema } from './common.js';

const NAME_MESSAGE = 'Enter your full name.';
const PHONE_MESSAGE = 'Enter a phone number, for example 9800000000.';
const TIME_MESSAGE = 'Use a time in the form HH:MM.';

const countDigits = (value: string): number => value.replace(/\D/g, '').length;

/** Stores one form of each number: no separators, and no 977 country code before a 10-digit number. */
const normalisePhone = (value: string): string => value.replace(/[ ()-]/g, '').replace(/^\+?977(?=\d{10}$)/, '');

export const createAppointmentSchema = z
  .strictObject(
    {
      serviceSlug: slugSchema.optional(),
      doctorSlug: slugSchema.optional(),
      date: z.iso.date('Use a real date in the form YYYY-MM-DD.'),
      time: z.string(TIME_MESSAGE).regex(/^([01]\d|2[0-3]):[0-5]\d$/, TIME_MESSAGE),
      patientName: z
        .string(NAME_MESSAGE)
        .trim()
        .min(2, NAME_MESSAGE)
        .max(100, 'Use 100 characters or fewer.')
        .regex(/^\P{Cc}*$/u, 'Remove special characters from the name.')
        .regex(/\p{L}/u, NAME_MESSAGE),
      phone: z
        .string(PHONE_MESSAGE)
        .trim()
        .regex(/^\+?[\d ()-]{7,20}$/, PHONE_MESSAGE)
        .refine((value) => countDigits(value) >= 7 && countDigits(value) <= 15, PHONE_MESSAGE)
        .transform(normalisePhone),
      notes: z
        .string('Enter the notes as text.')
        .trim()
        .max(500, 'Use 500 characters or fewer.')
        .refine((value) => !value.includes('\0'), 'Remove special characters from the notes.')
        .optional(),
    },
    { error: (issue) => (issue.code === 'invalid_type' ? 'Send the booking details as a JSON object.' : undefined) },
  )
  .refine((input) => input.serviceSlug !== undefined || input.doctorSlug !== undefined, {
    message: 'Choose a service or a dentist.',
    path: ['serviceSlug'],
  });

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
