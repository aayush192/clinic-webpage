import { randomInt } from 'node:crypto';

// No 0, O, 1, I or L, which are easy to mix up when read aloud.
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

const randomPart = (): string =>
  Array.from({ length: 4 }, () => ALPHABET.charAt(randomInt(ALPHABET.length))).join('');

/** For example LOTUS-7KQ2-M9XD. */
export const createReference = (): string => `LOTUS-${randomPart()}-${randomPart()}`;
