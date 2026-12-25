import { z } from 'zod';
import { slugSchema } from './common.js';

export const availabilityQuerySchema = z.object({
  service: slugSchema.optional(),
  doctor: slugSchema.optional(),
});
