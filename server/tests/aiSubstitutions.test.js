import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

/** What the model answers next, and every prompt it was sent. */
const replies = [];
const prompts = [];

vi.mock('@google/generative-ai', async (importOriginal) => ({
  ...(await importOriginal()),
  GoogleGenerativeAI: class {
    getGenerativeModel() {
      return {
        generateContent: async (prompt) => {
          prompts.push(prompt);
          const reply = replies.shift();
          if (reply instanceof Error) throw reply;
          return { response: { text: () => JSON.stringify(reply) } };
        },
      };
    }
  },
}));

const { app } = await import('../index.js');
const { User } = await import('../models/User.js');
const { Session } = await import('../models/Session.js');
const { createSession } = await import('../middleware/auth.js');
const { aiAllowance } = await import('../services/aiQuota.js');
const { clearAiCache } = await import('../services/aiCache.js');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create({ binary: { checkMD5: false } });
  await mongoose.connect(mongoServer.getUri());
  process.env.GEMINI_API_KEY = 'test-key';
});

afterAll(async () => {
  delete process.env.GEMINI_API_KEY;
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Promise.all([User.deleteMany({}), Session.deleteMany({})]);
  clearAiCache();
  replies.length = 0;
  prompts.length = 0;
});

/** Each test calls from its own address, so the burst limit (ten a minute) is not shared between them. */
let caller = 0;
let address = '';

async function account() {
  address = `10.0.0.${++caller}`;
  const user = await User.create({ email: 'ada@example.com', handle: 'ada', passwordHash: 'x', emailVerifiedAt: new Date() });
  return { user, token: await createSession({ userId: user._id }) };
}

const used = async (user) => aiAllowance(await User.findById(user._id)).used;
/** Refunds land after the response; give them a moment. */
const settle = () => new Promise((r) => setTimeout(r, 100));

const recipe = {
  title: 'Buttermilk scones',
  servings: 8,
  ingredients: [
    { quantity: 300, unit: 'g', name: 'self-raising flour' },
    { quantity: 175, unit: 'ml', name: 'buttermilk, cold' },
  ],
  steps: ['Rub the butter into the flour.', 'Bake at 220C for 12 minutes.'],
};

const SUBS = [{ substitute: 'Milk and lemon juice', ratio: '175 ml milk + 1 tbsp lemon', notes: 'Rest 5 minutes.' }];
const ADJUSTED = {
  ingredients: [{ change: 'changed', line: 2, quantity: 175, unit: 'ml', name: 'milk with 1 tbsp lemon juice', why: 'Acid for the rise' }],
  steps: [],
  expect: 'Much the same scone.',
};

const post = (path, token) => request(app).post(path).set('Authorization', `Bearer ${token}`).set('X-Forwarded-For', address);
const substitutions = (token, body = { ingredientName: 'buttermilk', recipeTitle: recipe.title }) =>
  post('/api/ai-substitutions', token).send(body);
const adjust = (token, substitute = 'milk and lemon juice') =>
  post('/api/ai-adjust', token).send({ recipe, line: 2, substitute, ingredientName: 'buttermilk' });

describe('substitutions and the recipe adjusted for one', () => {
  it('suggests substitutes, then works the recipe through for one, for a single action', async () => {
    const { user, token } = await account();
    replies.push(SUBS, ADJUSTED);

    const subs = await substitutions(token);
    expect(subs.statusCode).toBe(200);
    expect(subs.body.substitutions).toEqual(SUBS);

    const res = await adjust(token);
    expect(res.statusCode).toBe(200);
    expect(res.body.ingredients[0]).toMatchObject({ change: 'changed', line: 2, name: 'milk with 1 tbsp lemon juice' });
    expect(res.body.expect).toBe('Much the same scone.');
    expect(prompts[1]).toContain('"milk and lemon juice" instead of line 2');
    expect(await used(user)).toBe(1);
  });

  it('charges a second adjustment for the same ingredient', async () => {
    const { user, token } = await account();
    replies.push(SUBS, ADJUSTED, ADJUSTED);
    await substitutions(token);
    await adjust(token);
    await adjust(token, 'yoghurt');
    expect(await used(user)).toBe(2);
  });

  it('answers a repeated question from the cache, at no cost and without asking the model', async () => {
    const { user, token } = await account();
    replies.push(SUBS);
    await substitutions(token);
    const again = await substitutions(token, { ingredientName: 'Buttermilk', recipeTitle: 'buttermilk scones' });
    expect(again.body.substitutions).toEqual(SUBS);
    expect(prompts).toHaveLength(1);
    expect(await used(user)).toBe(1);
  });

  it('gives the paid-for adjustment back when it fails', async () => {
    const { user, token } = await account();
    replies.push(SUBS, Object.assign(new Error('overloaded'), { status: 400 }), ADJUSTED);
    await substitutions(token);
    expect((await adjust(token)).statusCode).toBe(500);
    await settle();
    expect((await adjust(token)).statusCode).toBe(200);
    expect(await used(user)).toBe(1);
  });

  it('names a timeout plainly when every model runs out of time', async () => {
    const { user, token } = await account();
    const slow = () => Object.assign(new Error('Request aborted when fetching https://...'), { name: 'GoogleGenerativeAIAbortError' });
    replies.push(...Array.from({ length: 5 }, slow));
    const res = await substitutions(token);
    expect(res.statusCode).toBe(504);
    expect(res.body.error).toBe('The AI took too long to answer.');
    await settle();
    expect(await used(user)).toBe(0);
  });

  it('refuses an adjustment that names no substitute or a line the recipe lacks', async () => {
    const { token } = await account();
    const bad = await post('/api/ai-adjust', token).send({ recipe, line: 5, substitute: 'x' });
    expect(bad.statusCode).toBe(400);
    expect(prompts).toHaveLength(0);
  });
});
