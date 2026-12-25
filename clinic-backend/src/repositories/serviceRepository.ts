import { prisma } from '../config/database.js';
import { doctorInclude } from './doctorRepository.js';

export const findServices = () =>
  prisma.service.findMany({
    select: { slug: true, name: true, category: true, visits: true, description: true },
    orderBy: { sortOrder: 'asc' },
  });

export const findServiceWithDoctors = (slug: string) =>
  prisma.service.findUnique({
    where: { slug },
    include: { doctors: { include: doctorInclude, orderBy: { sortOrder: 'asc' } } },
  });

export const findServiceSummary = (slug: string) =>
  prisma.service.findUnique({ where: { slug }, select: { id: true, slug: true, name: true } });
