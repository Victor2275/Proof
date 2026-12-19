import { describe, it, expect, beforeEach } from 'vitest';
import { AI_CACHE_MAX, AI_CACHE_TTL_MS, aiCacheKey, cachedAnswer, clearAiCache, rememberAnswer } from '../services/aiCache.js';

describe('the AI answer cache', () => {
  beforeEach(() => clearAiCache());

  it('gives back an answer to the same question, and none to a different one', () => {
    rememberAnswer(aiCacheKey('substitutions', 'butter', 'shortbread'), ['ghee']);
    expect(cachedAnswer(aiCacheKey('substitutions', 'butter', 'shortbread'))).toEqual(['ghee']);
    expect(cachedAnswer(aiCacheKey('substitutions', 'butter', 'scones'))).toBeUndefined();
  });

  it('forgets an answer after a day', () => {
    const key = aiCacheKey('x');
    rememberAnswer(key, 1, 0);
    expect(cachedAnswer(key, AI_CACHE_TTL_MS - 1)).toBe(1);
    expect(cachedAnswer(key, AI_CACHE_TTL_MS)).toBeUndefined();
  });

  it('drops the least recently used answer when full', () => {
    for (let i = 0; i < AI_CACHE_MAX; i++) rememberAnswer(aiCacheKey(i), i);
    cachedAnswer(aiCacheKey(0)); // used again: no longer the oldest
    rememberAnswer(aiCacheKey('new'), 'new');
    expect(cachedAnswer(aiCacheKey(0))).toBe(0);
    expect(cachedAnswer(aiCacheKey(1))).toBeUndefined();
    expect(cachedAnswer(aiCacheKey('new'))).toBe('new');
  });
});
