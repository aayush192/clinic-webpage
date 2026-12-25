import type { RequestHandler } from 'express';
import { pingDatabase } from '../repositories/healthRepository.js';

export const showHealth: RequestHandler = async (_req, res) => {
  await pingDatabase();
  res.json({ data: { status: 'ok' } });
};
