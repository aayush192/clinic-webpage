import { prisma } from '../config/database.js';
import { Prisma } from '../generated/prisma/client.js';
import { toDbDate } from '../utils/clinicTime.js';

const UNIQUE_CONSTRAINT_FAILED = 'P2002';

export const findBookedSlots = (doctorIds: number[], from: string, to: string) =>
  prisma.appointment.findMany({
    where: { doctorId: { in: doctorIds }, date: { gte: toDbDate(from), lte: toDbDate(to) } },
    select: { doctorId: true, date: true, time: true },
  });

export async function isSlotBooked(doctorId: number, date: string, time: string): Promise<boolean> {
  const count = await prisma.appointment.count({ where: { doctorId, date: toDbDate(date), time } });
  return count > 0;
}

export interface NewAppointment {
  reference: string;
  doctorId: number;
  serviceId: number | null;
  date: string;
  time: string;
  patientName: string;
  phone: string;
  notes: string | null;
}

/** Returns false when the slot or the reference is already used. */
export async function insertAppointment(appointment: NewAppointment): Promise<boolean> {
  try {
    await prisma.appointment.create({ data: { ...appointment, date: toDbDate(appointment.date) }, select: { id: true } });
    return true;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === UNIQUE_CONSTRAINT_FAILED) {
      return false;
    }
    throw error;
  }
}
