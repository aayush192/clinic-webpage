import { execFileSync } from 'node:child_process';

/** Brings the test database up to date once, before all tests. */
export default function setup(): void {
  const env = { ...process.env, DATABASE_URL: process.env.TEST_DATABASE_URL, LOG_LEVEL: 'error' };
  execFileSync('npx', ['prisma', 'migrate', 'deploy'], { env, stdio: 'pipe' });
  execFileSync('npx', ['prisma', 'db', 'seed'], { env, stdio: 'pipe' });
}
