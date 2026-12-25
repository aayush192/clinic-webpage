import { z } from 'zod';

/** Shapes of the JSON columns on a service. */
export const stepsSchema = z.array(z.object({ title: z.string(), text: z.string() }));
export const faqSchema = z.array(z.object({ question: z.string(), answer: z.string() }));
