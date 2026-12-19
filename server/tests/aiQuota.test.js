import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { app } from '../index.js';
import { User } from '../models/User.js';
import { Session } from '../models/Session.js';
import { createSession } from '../middleware/auth.js';
import { aiAllowance, alertHeavyUse, chargeAi, FREE_AI_PER_MONTH, PRO_AI_ALERT_AT, PRO_AI_PER_MONTH } from '../services/aiQuota.js';
import { sendEmail } from '../services/email.js';

vi.mock('../services/email.js', async (importOriginal) => ({
  ...(await importOriginal()),
  sendEmail: vi.fn(async () => true),
}));

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create({ binary: { checkMD5: false } });
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Promise.all([User.deleteMany({}), Session.deleteMany({})]);
  vi.mocked(sendEmail).mockClear();
});

async function account({ verified = true, plan = 'free' } = {}) {
  const user = await User.create({
    email: 'ada@example.com', handle: 'ada', passwordHash: 'x', plan,
    emailVerifiedAt: verified ? new Date() : null,
  });
  return { user, token: await createSession({ userId: user._id }) };
}

/** A call that reaches the AI route and fails there (a name that does not resolve): it should cost nothing. */
const extract = (token) => request(app).post('/api/extract').set('Authorization', `Bearer ${token}`).send({ url: 'not-a-url.invalid' });
/** A call that the route answers with a 400 before any AI runs. */
const analyse = (token) => request(app).post('/api/ai-substitutions').set('Authorization', `Bearer ${token}`).send({});

describe('the AI allowance', () => {
  it('asks a stranger to sign in, and an unconfirmed account to confirm its email', async () => {
    expect((await request(app).post('/api/extract').send({ url: 'x' })).statusCode).toBe(401);
    const { token } = await account({ verified: false });
    const res = await extract(token);
    expect(res.statusCode).toBe(403);
    expect(res.body.unverified).toBe(true);
  });

  it('charges a confirmed account one action per call, and refunds a failed one', async () => {
    const { user, token } = await account();
    expect((await extract(token)).statusCode).toBe(500); // fails at the route: refunded
    await new Promise((r) => setTimeout(r, 100));
    expect(aiAllowance(await User.findById(user._id)).used).toBe(0);
  });

  it('stops at the monthly limit, with a message that says when it resets', async () => {
    const { user } = await account();
    for (let i = 0; i < FREE_AI_PER_MONTH; i++) expect(await chargeAi(user._id)).toBe(true);
    expect(await chargeAi(user._id)).toBe(false);

    const token = await createSession({ userId: user._id });
    const res = await analyse(token);
    expect(res.statusCode).toBe(429);
    expect(res.body.error).toMatch(/resets on the 1st/);
  });

  it('starts the count again in a new month', async () => {
    const { user } = await account();
    const august = new Date('2026-08-31T23:00:00Z');
    for (let i = 0; i < FREE_AI_PER_MONTH; i++) await chargeAi(user._id, august);
    expect(await chargeAi(user._id, august)).toBe(false);
    expect(await chargeAi(user._id, new Date('2026-09-01T01:00:00Z'))).toBe(true);
    expect(aiAllowance(await User.findById(user._id), new Date('2026-09-02T00:00:00Z'))).toEqual({
      used: 1, limit: FREE_AI_PER_MONTH, period: '2026-09',
    });
  });

  it('does not overspend when calls race for the last action', async () => {
    const { user } = await account();
    for (let i = 0; i < FREE_AI_PER_MONTH - 1; i++) await chargeAi(user._id);
    const results = await Promise.all([chargeAi(user._id), chargeAi(user._id), chargeAi(user._id)]);
    expect(results.filter(Boolean)).toHaveLength(1);
  });

  it('lets Pro past the free allowance', async () => {
    const { user, token } = await account({ plan: 'pro' });
    await User.updateOne({ _id: user._id }, { aiQuota: { period: new Date().toISOString().slice(0, 7), used: FREE_AI_PER_MONTH } });
    expect((await analyse(token)).statusCode).toBe(400); // past the free allowance, still reached the route
  });

  it('counts Pro use, and refunds a failed call', async () => {
    const { user, token } = await account({ plan: 'pro' });
    expect(await chargeAi(user._id, new Date(), PRO_AI_PER_MONTH)).toBe(true);
    expect((await extract(token)).statusCode).toBe(500); // charged, then refunded
    await new Promise((r) => setTimeout(r, 100));
    expect((await User.findById(user._id)).aiQuota.used).toBe(1);
  });

  it('stops Pro at the monthly ceiling, with a message that says when it resets', async () => {
    const { user, token } = await account({ plan: 'pro' });
    const period = new Date().toISOString().slice(0, 7);
    await User.updateOne({ _id: user._id }, { aiQuota: { period, used: PRO_AI_PER_MONTH - 1 } });
    expect((await analyse(token)).statusCode).toBe(400); // the last action reaches the route

    await User.updateOne({ _id: user._id }, { aiQuota: { period, used: PRO_AI_PER_MONTH } });
    const res = await analyse(token);
    expect(res.statusCode).toBe(429);
    expect(res.body.quota).toBe(true);
    expect(res.body.error).toMatch(new RegExp(`${PRO_AI_PER_MONTH} AI actions this month`));
    expect(res.body.error).toMatch(/resets on the 1st/);
  });

  it('emails the owner once when a Pro account reaches the alert line in a month', async () => {
    await User.create({ email: 'owner@example.com', handle: 'proof', passwordHash: 'x', role: 'owner', plan: 'pro', emailVerifiedAt: new Date() });
    const { user, token } = await account({ plan: 'pro' });
    const period = new Date().toISOString().slice(0, 7);
    await User.updateOne({ _id: user._id }, { aiQuota: { period, used: PRO_AI_ALERT_AT - 2 } });

    await analyse(token); // 199: under the line
    expect(sendEmail).not.toHaveBeenCalled();

    await User.updateOne({ _id: user._id }, { 'aiQuota.used': PRO_AI_ALERT_AT - 1 });
    await analyse(token); // 200: over it
    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(vi.mocked(sendEmail).mock.calls[0][0]).toMatchObject({ to: 'owner@example.com', subject: expect.stringContaining('@ada') });

    await User.updateOne({ _id: user._id }, { 'aiQuota.used': PRO_AI_ALERT_AT + 10 });
    await analyse(token); // still over it, the same month: no second email
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });

  it('alerts again in a new month, and sends one email when calls race', async () => {
    await User.create({ email: 'owner@example.com', handle: 'proof', passwordHash: 'x', role: 'owner', plan: 'pro', emailVerifiedAt: new Date() });
    const { user } = await account({ plan: 'pro' });
    const august = new Date('2026-08-15T12:00:00Z');
    await User.updateOne({ _id: user._id }, { aiQuota: { period: '2026-08', used: PRO_AI_ALERT_AT } });
    const raced = await Promise.all([alertHeavyUse(user, august), alertHeavyUse(user, august), alertHeavyUse(user, august)]);
    expect(raced.filter(Boolean)).toHaveLength(1);
    expect(sendEmail).toHaveBeenCalledTimes(1);

    const september = new Date('2026-09-15T12:00:00Z');
    await User.updateOne({ _id: user._id }, { 'aiQuota.period': '2026-09', 'aiQuota.used': PRO_AI_ALERT_AT });
    expect(await alertHeavyUse(user, september)).toBe(true);
    expect(sendEmail).toHaveBeenCalledTimes(2);
  });

  it('never alerts for a free account', async () => {
    await User.create({ email: 'owner@example.com', handle: 'proof', passwordHash: 'x', role: 'owner', plan: 'pro', emailVerifiedAt: new Date() });
    const { user, token } = await account();
    await User.updateOne({ _id: user._id }, { aiQuota: { period: new Date().toISOString().slice(0, 7), used: 0 } });
    await analyse(token);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("is reported on the account, so the AI sheets can show what's left", async () => {
    const { token } = await account();
    const me = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);
    expect(me.body.ai).toMatchObject({ used: 0, limit: FREE_AI_PER_MONTH });
  });
});
