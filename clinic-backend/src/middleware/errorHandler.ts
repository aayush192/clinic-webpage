import type { ErrorRequestHandler, RequestHandler } from 'express';
import { logger } from '../config/logger.js';
import { AppError } from '../utils/appError.js';

export const routeNotFound: RequestHandler = () => {
  throw new AppError(404, 'NOT_FOUND', 'This address does not exist.');
};

/** Express and its body parser mark bad requests (broken JSON, body too large) with a 4xx status. */
function clientErrorStatus(error: unknown): number | undefined {
  if (error instanceof Error && 'status' in error && typeof error.status === 'number') {
    return error.status >= 400 && error.status < 500 ? error.status : undefined;
  }
  return undefined;
}

function toAppError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }
  const status = clientErrorStatus(error);
  if (status === 413) {
    return new AppError(413, 'VALIDATION_ERROR', 'The request is too large.');
  }
  if (status !== undefined) {
    return new AppError(status, 'VALIDATION_ERROR', 'The request could not be read.');
  }
  return new AppError(500, 'INTERNAL_ERROR', 'Something went wrong. Please try again.');
}

/** Error messages can repeat what a patient typed, so only the type, code and call sites are logged. */
function describeError(error: unknown): Record<string, unknown> {
  if (!(error instanceof Error)) {
    return { errorType: typeof error };
  }
  return {
    errorType: error.name,
    errorCode: 'code' in error ? error.code : undefined,
    callSites: error.stack?.split('\n').filter((line) => /^\s+at /.test(line)),
  };
}

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  const appError = toAppError(error);
  if (appError.status >= 500) {
    logger.error({ ...describeError(error), method: req.method, path: req.path }, 'Request failed');
  }
  const { code, message, details } = appError;
  res.status(appError.status).json({ error: { code, message, ...(details ? { details } : {}) } });
};
