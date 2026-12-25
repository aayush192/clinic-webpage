import { prisma } from '../config/database.js';
import type { Prisma } from '../generated/prisma/client.js';

export const doctorInclude = {
  availabilities: { select: { weekday: true, time: true } },
  services: { select: { slug: true, name: true }, orderBy: { sortOrder: 'asc' } },
} satisfies Prisma.DoctorInclude;

export type DoctorRecord = Prisma.DoctorGetPayload<{ include: typeof doctorInclude }>;

/** All dentists in display order, or only the one with this slug. */
export const findDoctors = (slug?: string): Promise<DoctorRecord[]> =>
  prisma.doctor.findMany({
    where: slug === undefined ? {} : { slug },
    include: doctorInclude,
    orderBy: { sortOrder: 'asc' },
  });
