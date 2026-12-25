import { prisma } from '../config/database.js';

export async function pingDatabase(): Promise<void> {
  await prisma.$queryRaw`SELECT 1`;
}
