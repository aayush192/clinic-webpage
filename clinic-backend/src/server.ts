import { createApp } from './app.js';
import { prisma } from './config/database.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';

const SHUTDOWN_TIMEOUT_MS = 10_000;

const server = createApp().listen(env.PORT, (error) => {
  if (error) {
    logger.fatal({ err: error }, 'Server could not start');
    process.exit(1);
  }
  logger.info({ port: env.PORT }, 'Server started');
});

let stopping = false;

function shutDown(signal: string): void {
  if (stopping) {
    return;
  }
  stopping = true;
  logger.info({ signal }, 'Server stopping');
  setTimeout(() => process.exit(1), SHUTDOWN_TIMEOUT_MS).unref();
  server.close(() => {
    prisma.$disconnect().then(
      () => process.exit(0),
      () => process.exit(1),
    );
  });
}

process.on('SIGINT', shutDown);
process.on('SIGTERM', shutDown);
