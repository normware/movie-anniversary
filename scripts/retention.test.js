import test from 'node:test';
import assert from 'node:assert/strict';
import { assertFresh, MAX_AGE_MS } from './retention.js';

test('accept only known acquisition times younger than 150 days', () => {
  const now = Date.parse('2026-12-20T12:00:00Z');
  const iso = ms => new Date(ms).toISOString();
  assertFresh(iso(now - MAX_AGE_MS + 1), now);
  for (const date of [null, undefined, 'invalid', iso(now + 1), iso(now - MAX_AGE_MS), '2026-05-17T11:22:46.239Z']) {
    assert.throws(() => assertFresh(date, now), /expired TMDB cache/);
  }
});
