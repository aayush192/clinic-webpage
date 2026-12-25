import { prisma } from '../src/config/database.js';
import { logger } from '../src/config/logger.js';
import { toDbDate } from '../src/utils/clinicTime.js';
import { doctors, posts, services } from './seed-data.js';

// Safe to run again: it updates this content and never touches appointments.
async function seed(): Promise<void> {
  await prisma.$transaction(
    async (tx) => {
      for (const [sortOrder, service] of services.entries()) {
        const data = { ...service, sortOrder };
        await tx.service.upsert({ where: { slug: service.slug }, create: data, update: data });
      }
      const offered = services.map(({ slug }) => ({ slug }));

      for (const [sortOrder, { days, times, ...details }] of doctors.entries()) {
        const data = { ...details, sortOrder };
        const { id } = await tx.doctor.upsert({
          where: { slug: details.slug },
          create: { ...data, services: { connect: offered } },
          update: { ...data, services: { set: offered } },
        });
        await tx.availability.deleteMany({ where: { doctorId: id } });
        await tx.availability.createMany({
          data: days.flatMap((weekday) => times.map((time) => ({ doctorId: id, weekday, time }))),
        });
      }

      for (const post of posts) {
        const data = { ...post, publishedAt: toDbDate(post.publishedAt) };
        await tx.post.upsert({ where: { slug: post.slug }, create: data, update: data });
      }
    },
    { timeout: 30_000 },
  );
}

try {
  await seed();
  logger.info('Seed finished');
} catch (error) {
  logger.error({ err: error }, 'Seed failed');
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
