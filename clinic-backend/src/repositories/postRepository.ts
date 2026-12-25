import { prisma } from '../config/database.js';

export const findPosts = (skip: number, take: number) =>
  prisma.$transaction([
    prisma.post.findMany({
      select: { slug: true, title: true, excerpt: true, publishedAt: true },
      orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
      skip,
      take,
    }),
    prisma.post.count(),
  ]);

export const findPost = (slug: string) => prisma.post.findUnique({ where: { slug } });
