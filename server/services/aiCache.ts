import { createHash } from 'node:crypto';

/*
 * Answers the AI has already given, kept in memory for a day.
 *
 * Asking about buttermilk in the same recipe twice should cost neither a wait
 * nor an action. Keys are hashes of what was asked, never of who asked, so the
 * cache holds no one's account; a restart empties it, which costs only time.
 */

export const AI_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
export const AI_CACHE_MAX = 500;

const entries = new Map<string, { value: unknown; expires: number }>();

/** A key for one question: the route's name and everything that shapes the answer. */
export const aiCacheKey = (...parts: unknown[]): string =>
  createHash('sha256').update(JSON.stringify(parts)).digest('hex');

export function cachedAnswer<T>(key: string, now = Date.now()): T | undefined {
  const entry = entries.get(key);
  if (!entry) return undefined;
  if (entry.expires <= now) {
    entries.delete(key);
    return undefined;
  }
  // Most recently used goes to the back, so the oldest is the one dropped.
  entries.delete(key);
  entries.set(key, entry);
  return entry.value as T;
}

export function rememberAnswer(key: string, value: unknown, now = Date.now()) {
  entries.delete(key);
  entries.set(key, { value, expires: now + AI_CACHE_TTL_MS });
  while (entries.size > AI_CACHE_MAX) entries.delete(entries.keys().next().value!);
}

/** Test hook. */
export const clearAiCache = () => entries.clear();
