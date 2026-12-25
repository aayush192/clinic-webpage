import type { RequestHandler } from 'express';
import { listDoctors } from '../services/doctorService.js';

export const indexDoctors: RequestHandler = async (_req, res) => {
  res.json({ data: await listDoctors() });
};
