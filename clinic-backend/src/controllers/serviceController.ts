import type { RequestHandler } from 'express';
import { validated } from '../middleware/validated.js';
import { getService, listServices } from '../services/treatmentService.js';
import { slugParamsSchema } from '../validators/common.js';

export const indexServices: RequestHandler = async (_req, res) => {
  res.json({ data: await listServices() });
};

export const showService = validated('params', slugParamsSchema, async ({ slug }, _req, res) => {
  res.json({ data: await getService(slug) });
});
