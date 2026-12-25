import { config } from 'dotenv';
import { defineConfig } from 'vitest/config';

config({ quiet: true });

const testDatabaseUrl = process.env.TEST_DATABASE_URL;
if (!testDatabaseUrl) {
  throw new Error('Set TEST_DATABASE_URL to an empty Postgres database used only for tests. See .env.example.');
}
if (testDatabaseUrl === process.env.DATABASE_URL) {
  throw new Error('TEST_DATABASE_URL must not be the same as DATABASE_URL: the tests delete appointments.');
}
if (!new URL(testDatabaseUrl).pathname.endsWith('_test')) {
  throw new Error('The database name in TEST_DATABASE_URL must end in _test: the tests delete appointments.');
}

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    globalSetup: 'tests/globalSetup.ts',
    fileParallelism: false,
    env: { NODE_ENV: 'test', LOG_LEVEL: 'silent', DATABASE_URL: testDatabaseUrl },
  },
});
