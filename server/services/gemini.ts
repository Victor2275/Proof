import { GoogleGenerativeAI, type GenerativeModel, type ResponseSchema } from '@google/generative-ai';

/**
 * Models are tried in this order, all Flash-family so the free tier covers them.
 * A call falls through to the next model when the one it asked cannot serve it
 * (retired, out of quota, unpaid, overloaded, or too slow); any other failure —
 * a bad prompt, a bad key — would fail the same on every model, so it is thrown
 * at once.
 * gemini-2.5-* is closed to new projects (404 "no longer available to new users").
 */
export const MODELS = [
  'gemini-3.6-flash',
  'gemini-3.5-flash',
  'gemini-3.7-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
] as const;

const FALL_THROUGH = new Set([402, 404, 429, 500, 503]);

/** What the SDK throws when a request runs past its timeout. */
const TIMED_OUT = 'GoogleGenerativeAIAbortError';

/** How long one model is given before the next is asked, unless a call says otherwise. */
export const DEFAULT_TIMEOUT_MS = 45_000;

/** A model that answered 404 is gone for good; stop asking it until restart. */
const retired = new Set<string>();

/**
 * How long a model reasons before it answers. Gemini 3 Flash thinks at "high"
 * unless told otherwise, which is seconds of reasoning that three swaps for
 * buttermilk do not need; each call names the least that keeps its answer good.
 */
export type ThinkingLevel = 'minimal' | 'low' | 'medium' | 'high';

/** Models that refused a thinking level; they are asked without one until restart. */
const thinkless = new Set<string>();

/** A 400 about the thinking setting itself, rather than about the request. */
const refusedThinking = (err: any) => err?.status === 400 && /thinking/i.test(String(err?.message ?? ''));

type Request = Parameters<GenerativeModel['generateContent']>[0];

export interface ModelOptions {
  /** A small ask: the Lite models first, which answer it faster and as well. */
  prefer?: 'lite';
  /** How long each model is given before the next is asked. */
  timeoutMs?: number;
  /** How much the model reasons first. Left out, the model's own default (high). */
  thinking?: ThinkingLevel;
}

/** The chain in the order a call asks it: Lite first for a small ask. */
export const modelOrder = (prefer?: 'lite'): string[] =>
  prefer === 'lite'
    ? [...MODELS.filter((m) => m.includes('lite')), ...MODELS.filter((m) => !m.includes('lite'))]
    : [...MODELS];

const getModel = (jsonMode = false, responseSchema?: ResponseSchema, options: ModelOptions = {}) => {
  if (!process.env.GEMINI_API_KEY) return null;
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const generationConfig = jsonMode ? { responseMimeType: 'application/json', ...(responseSchema ? { responseSchema } : {}) } : undefined;
  const timeout = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  // The SDK predates thinking levels but sends generationConfig to the API as it is.
  const withThinking = options.thinking
    ? { ...generationConfig, thinkingConfig: { thinkingLevel: options.thinking } }
    : generationConfig;

  const ask = (model: string, request: Request) => {
    const config = thinkless.has(model) ? generationConfig : withThinking;
    return genAI.getGenerativeModel({ model, generationConfig: config }, { timeout }).generateContent(request);
  };

  return {
    async generateContent(request: Request) {
      let lastError: unknown;
      for (const model of modelOrder(options.prefer)) {
        if (retired.has(model)) continue;
        try {
          try {
            return await ask(model, request);
          } catch (err) {
            // A model that does not take a thinking level is asked again without one.
            if (!options.thinking || thinkless.has(model) || !refusedThinking(err)) throw err;
            thinkless.add(model);
            return await ask(model, request);
          }
        } catch (err: any) {
          if (err?.name !== TIMED_OUT && !FALL_THROUGH.has(err?.status)) throw err;
          if (err.status === 404) retired.add(model);
          lastError = err;
        }
      }
      throw lastError ?? new Error('Every Gemini model is retired; update MODELS in server/services/gemini.ts.');
    },
  };
};

/** A model that answers in JSON; given a schema, in exactly that shape (structured output). */
export const getFlashJsonModel = (responseSchema?: ResponseSchema, options?: ModelOptions) => getModel(true, responseSchema, options);

export const isGeminiConfigured = (): boolean => !!process.env.GEMINI_API_KEY;

/** Test hook: forget which models have been seen retired or refusing a thinking level. */
export const resetRetiredModels = () => {
  retired.clear();
  thinkless.clear();
};

/** Whether a failure was every model running past its time. */
export const isTimeout = (err: unknown): boolean => (err as { name?: string } | null)?.name === TIMED_OUT;
