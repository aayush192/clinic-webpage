import { validated } from '../middleware/validated.js';
import { createAppointment } from '../services/appointmentService.js';
import { createAppointmentSchema } from '../validators/appointment.js';

export const storeAppointment = validated('body', createAppointmentSchema, async (input, _req, res) => {
  res.status(201).json({ data: await createAppointment(input) });
});
