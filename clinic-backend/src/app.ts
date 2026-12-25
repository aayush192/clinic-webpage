import cors from 'cors';
import express from 'express';
import type { Express } from 'express';
import { env } from './config/env.js';
import { API_PREFIX, JSON_BODY_LIMIT } from './constants/http.js';
import { errorHandler, routeNotFound } from './middleware/errorHandler.js';
import { createRateLimit } from './middleware/rateLimit.js';
import { createApiRouter } from './routes/index.js';

interface AppOptions {
  rateLimitMax?: number;
  bookingRateLimitMax?: number;
}

export function createApp({
  rateLimitMax = env.RATE_LIMIT_MAX,
  bookingRateLimitMax = env.BOOKING_RATE_LIMIT_MAX,
}: AppOptions = {}): Express {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', env.TRUST_PROXY_HOPS);
  app.use(cors({ origin: env.CORS_ORIGIN, methods: ['GET', 'POST'] }));
  app.use(createRateLimit(rateLimitMax));
  app.use(express.json({ limit: JSON_BODY_LIMIT }));
  app.use(API_PREFIX, createApiRouter(bookingRateLimitMax));
  app.use(routeNotFound);
  app.use(errorHandler);
  return app;
}
