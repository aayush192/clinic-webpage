import { validated } from '../middleware/validated.js';
import { getAvailability } from '../services/availabilityService.js';
import { availabilityQuerySchema } from '../validators/availability.js';

export const showAvailability = validated('query', availabilityQuerySchema, async ({ service, doctor }, _req, res) => {
  res.json({ data: await getAvailability(service, doctor) });
});
