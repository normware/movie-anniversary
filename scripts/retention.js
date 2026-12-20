// Leave a margin before the shortest possible six calendar months.
export const MAX_AGE_MS = 150 * 86400000;

/** Reject stale, missing or future acquisition times before rendering any page. */
export function assertFresh(fetchedAt, now = Date.now()) {
  const time = typeof fetchedAt === 'string' ? Date.parse(fetchedAt) : NaN;
  if (!Number.isFinite(time) || time > now || now - time >= MAX_AGE_MS) {
    throw new Error('Invalid or expired TMDB cache. Run npm run rebuild.');
  }
}
