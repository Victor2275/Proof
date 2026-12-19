import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const answers = new Map();
const asked = [];
const configs = [];
const requestOptions = [];
const refusesThinking = new Set();

vi.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: class {
    getGenerativeModel({ model, generationConfig }, options) {
      configs.push(generationConfig);
      requestOptions.push(options);
      return {
        generateContent: async () => {
          asked.push(model);
          if (generationConfig?.thinkingConfig && refusesThinking.has(model)) {
            throw Object.assign(new Error('[400] thinking_level is not supported for this model'), { status: 400 });
          }
          const answer = answers.get(model);
          if (answer instanceof Error) throw answer;
          return { response: { text: () => answer ?? `{"from":"${model}"}` } };
        },
      };
    }
  },
}));

const { MODELS, DEFAULT_TIMEOUT_MS, getFlashJsonModel, isTimeout, modelOrder, resetRetiredModels } = await import('../services/gemini.js');

const failure = (status) => Object.assign(new Error(`[${status}]`), { status });
const timeout = () => Object.assign(new Error('Request aborted'), { name: 'GoogleGenerativeAIAbortError' });

describe('the Gemini model chain', () => {
  beforeEach(() => {
    process.env.GEMINI_API_KEY = 'test-key';
    answers.clear();
    asked.length = 0;
    configs.length = 0;
    requestOptions.length = 0;
    refusesThinking.clear();
    resetRetiredModels();
  });
  afterEach(() => { delete process.env.GEMINI_API_KEY; });

  it('stays on Flash models, which the free tier covers, and none of the retired 2.5 ones', () => {
    for (const model of MODELS) {
      expect(model).toContain('flash');
      expect(model).not.toMatch(/^gemini-2\.5-/);
    }
  });

  it('asks for JSON, and in exactly the given shape when there is one', async () => {
    const schema = { type: 'object', properties: { title: { type: 'string' } } };
    await getFlashJsonModel().generateContent('hi');
    await getFlashJsonModel(schema).generateContent('hi');
    expect(configs).toEqual([
      { responseMimeType: 'application/json' },
      { responseMimeType: 'application/json', responseSchema: schema },
    ]);
  });

  it('answers from the first model when it works', async () => {
    const result = await getFlashJsonModel().generateContent('hi');
    expect(result.response.text()).toBe(`{"from":"${MODELS[0]}"}`);
    expect(asked).toEqual([MODELS[0]]);
  });

  it('falls through to the next model on quota, billing, retirement and overload', async () => {
    answers.set(MODELS[0], failure(429));
    answers.set(MODELS[1], failure(402));
    answers.set(MODELS[2], failure(503));
    const result = await getFlashJsonModel().generateContent('hi');
    expect(result.response.text()).toBe(`{"from":"${MODELS[3]}"}`);
    expect(asked).toEqual(MODELS.slice(0, 4));
  });

  it('stops asking a retired model on later calls', async () => {
    answers.set(MODELS[0], failure(404));
    await getFlashJsonModel().generateContent('hi');
    asked.length = 0;
    await getFlashJsonModel().generateContent('hi');
    expect(asked).toEqual([MODELS[1]]);
  });

  it('throws at once on a failure every model would share', async () => {
    answers.set(MODELS[0], failure(400));
    await expect(getFlashJsonModel().generateContent('hi')).rejects.toMatchObject({ status: 400 });
    expect(asked).toEqual([MODELS[0]]);
  });

  it('throws the last failure when every model is out', async () => {
    for (const model of MODELS) answers.set(model, failure(429));
    await expect(getFlashJsonModel().generateContent('hi')).rejects.toMatchObject({ status: 429 });
    expect(asked).toEqual([...MODELS]);
  });

  it('gives each model a time limit, a default unless the call names one', async () => {
    await getFlashJsonModel().generateContent('hi');
    await getFlashJsonModel(undefined, { timeoutMs: 8000 }).generateContent('hi');
    expect(requestOptions).toEqual([{ timeout: DEFAULT_TIMEOUT_MS }, { timeout: 8000 }]);
  });

  it('asks the next model when one runs past its time, and names a timeout when all do', async () => {
    answers.set(MODELS[0], timeout());
    const result = await getFlashJsonModel().generateContent('hi');
    expect(result.response.text()).toBe(`{"from":"${MODELS[1]}"}`);

    for (const model of MODELS) answers.set(model, timeout());
    const err = await getFlashJsonModel().generateContent('hi').catch((e) => e);
    expect(isTimeout(err)).toBe(true);
  });

  it('asks the Lite models first for a small ask, and still every model in the end', async () => {
    const lite = modelOrder('lite');
    expect(lite.slice(0, 2).every((m) => m.includes('lite'))).toBe(true);
    expect([...lite].sort()).toEqual([...MODELS].sort());
    await getFlashJsonModel(undefined, { prefer: 'lite' }).generateContent('hi');
    expect(asked).toEqual([lite[0]]);
  });

  it('names a thinking level when the call asks for one, and none otherwise', async () => {
    await getFlashJsonModel(undefined, { thinking: 'minimal' }).generateContent('hi');
    await getFlashJsonModel().generateContent('hi');
    expect(configs).toEqual([
      { responseMimeType: 'application/json', thinkingConfig: { thinkingLevel: 'minimal' } },
      { responseMimeType: 'application/json' },
    ]);
  });

  it('asks a model that refuses a thinking level again without one, and remembers it', async () => {
    refusesThinking.add(MODELS[0]);
    const result = await getFlashJsonModel(undefined, { thinking: 'low' }).generateContent('hi');
    expect(result.response.text()).toBe(`{"from":"${MODELS[0]}"}`);
    expect(configs.map((c) => c.thinkingConfig)).toEqual([{ thinkingLevel: 'low' }, undefined]);

    configs.length = 0;
    await getFlashJsonModel(undefined, { thinking: 'low' }).generateContent('hi');
    expect(configs).toEqual([{ responseMimeType: 'application/json' }]);
  });

  it('still throws a 400 that is not about thinking at once', async () => {
    answers.set(MODELS[0], failure(400));
    await expect(getFlashJsonModel(undefined, { thinking: 'low' }).generateContent('hi')).rejects.toMatchObject({ status: 400 });
    expect(asked).toEqual([MODELS[0]]);
  });
});
