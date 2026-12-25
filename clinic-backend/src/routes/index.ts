import { Router } from 'express';
import { storeAppointment } from '../controllers/appointmentController.js';
import { showAvailability } from '../controllers/availabilityController.js';
import { indexDoctors } from '../controllers/doctorController.js';
import { showHealth } from '../controllers/healthController.js';
import { indexPosts, showPost } from '../controllers/postController.js';
import { indexServices, showService } from '../controllers/serviceController.js';
import { createRateLimit } from '../middleware/rateLimit.js';

export function createApiRouter(bookingRateLimitMax: number): Router {
  const router = Router();
  router.get('/health', showHealth);
  router.get('/services', indexServices);
  router.get('/services/:slug', showService);
  router.get('/doctors', indexDoctors);
  router.get('/availability', showAvailability);
  router.post('/appointments', createRateLimit(bookingRateLimitMax), storeAppointment);
  router.get('/posts', indexPosts);
  router.get('/posts/:slug', showPost);
  return router;
}
