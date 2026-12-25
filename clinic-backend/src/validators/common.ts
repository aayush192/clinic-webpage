import { z } from 'zod';

export const slugSchema = z
  .string('Use lowercase letters, numbers and hyphens.')
  .max(100, 'Use 100 characters or fewer.')
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens.');

export const slugParamsSchema = z.object({ slug: slugSchema });
