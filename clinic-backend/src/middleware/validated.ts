import type { Request, RequestHandler, Response } from 'express';
import type { z } from 'zod';
import { AppError } from '../utils/appError.js';

type InputSource = 'body' | 'params' | 'query';

/** Checks one part of the request, then calls the controller with the typed result. */
export function validated<Schema extends z.ZodType>(
  source: InputSource,
  schema: Schema,
  handler: (input: z.output<Schema>, req: Request, res: Response) => Promise<void>,
): RequestHandler {
  return async (req, res) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join('.') || source,
        message: issue.message,
      }));
      throw new AppError(400, 'VALIDATION_ERROR', 'Some of the information is missing or not valid.', details);
    }
    await handler(result.data, req, res);
  };
}
