/*
 * Who may use the AI, and how much: a small free monthly quota, and a fair-use
 * ceiling on Pro.
 *
 * Every AI call costs money. A confirmed free account has FREE_AI_PER_MONTH
 * actions a month — import, restructure and substitutions all draw on the one
 * count. Pro (the owner's account among them) is unlimited in practice, but is
 * counted the same way: at PRO_AI_ALERT_AT actions in a month the owner is
 * emailed once, and PRO_AI_PER_MONTH is the most one account can spend, so a
 * runaway script or a leaked session cannot run up the bill unseen.
 * A call is charged before it runs and refunded if it fails, so two requests
 * racing cannot both spend the last action, and an outage costs nothing.
 *
 * Two calls run free: one the cache already answers (server/services/aiCache.ts),
 * and the first recipe adjustment after a charged set of substitutions for the
 * same ingredient, so trying one swap is one action rather than two.
 */
import type { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { bearerToken, readSession } from '../middleware/auth.js';
import { sendEmail } from './email.js';

export const FREE_AI_PER_MONTH = 5;
/** Pro use past this in a month emails the owner, once. A typical Pro baker uses about 25. */
export const PRO_AI_ALERT_AT = 200;
/** The most a Pro account can spend in a month. */
export const PRO_AI_PER_MONTH = 500;

export const currentPeriod = (now = new Date()) => now.toISOString().slice(0, 7);

type QuotaUser = { plan?: string; aiQuota?: { period?: string; used?: number } };

const monthlyLimit = (plan?: string) => (plan === 'pro' ? PRO_AI_PER_MONTH : FREE_AI_PER_MONTH);

/** What the account holder sees: used this month, and the limit (null when there is none). */
export function aiAllowance(user: QuotaUser, now = new Date()) {
  const period = currentPeriod(now);
  const used = user.aiQuota?.period === period ? user.aiQuota.used ?? 0 : 0;
  return { used, limit: user.plan === 'pro' ? null : FREE_AI_PER_MONTH, period };
}

/** Spends one action if the month has one left. Atomic, so racing requests cannot overspend. */
export async function chargeAi(userId: string, now = new Date(), limit = FREE_AI_PER_MONTH): Promise<boolean> {
  const period = currentPeriod(now);
  // A new month: the first action of it starts the count again.
  const reset = await User.updateOne(
    { _id: userId, 'aiQuota.period': { $ne: period } },
    { $set: { 'aiQuota.period': period, 'aiQuota.used': 1 } },
  );
  if (reset.modifiedCount === 1) return true;
  const spent = await User.updateOne(
    { _id: userId, 'aiQuota.period': period, 'aiQuota.used': { $lt: limit } },
    { $inc: { 'aiQuota.used': 1 } },
  );
  return spent.modifiedCount === 1;
}

export async function refundAi(userId: string, now = new Date()) {
  await User.updateOne(
    { _id: userId, 'aiQuota.period': currentPeriod(now), 'aiQuota.used': { $gt: 0 } },
    { $inc: { 'aiQuota.used': -1 } },
  );
}

/**
 * Emails the owner the first time a Pro account reaches PRO_AI_ALERT_AT in a
 * month. Marking the month is atomic, so racing calls send one email. True when
 * this call was the one that crossed the line.
 */
export async function alertHeavyUse(user: { _id: string; handle: string }, now = new Date()): Promise<boolean> {
  const period = currentPeriod(now);
  const marked = await User.updateOne(
    { _id: user._id, 'aiQuota.period': period, 'aiQuota.used': { $gte: PRO_AI_ALERT_AT }, 'aiQuota.alerted': { $ne: period } },
    { $set: { 'aiQuota.alerted': period } },
  );
  if (marked.modifiedCount !== 1) return false;

  const owner = await User.findOne({ role: 'owner' }).select('email');
  const sent = owner ? await sendEmail(heavyUseEmail(owner.email, user.handle)) : false;
  if (!sent) console.warn(`AI use: @${user.handle} has used ${PRO_AI_ALERT_AT} actions this month; the owner could not be emailed.`);
  return true;
}

export const heavyUseEmail = (to: string, handle: string) => ({
  to,
  subject: `Proof: @${handle} has used ${PRO_AI_ALERT_AT} AI actions this month`,
  text: [
    `@${handle} has used ${PRO_AI_ALERT_AT} AI actions this month. A typical Pro account uses about 25.`,
    '',
    `At ${PRO_AI_PER_MONTH} its AI stops until the 1st. If this looks like a script, suspend the account from the moderation page.`,
  ].join('\n'),
});

/** Which ingredient of which recipe a set of substitutions was for. */
export const followUpKey = (recipeTitle: string, ingredient: string) =>
  `${recipeTitle.trim().toLowerCase()}|${ingredient.trim().toLowerCase()}`.slice(0, 240);

/** After charged substitutions: the next adjustment for that ingredient is already paid for. */
export async function grantFollowUp(userId: string, key: string) {
  await User.updateOne({ _id: userId }, { $set: { 'aiQuota.followUp': key } });
}

/** Spends the paid-for adjustment, if this is the ingredient it was for. Atomic. */
export async function spendFollowUp(userId: string, key: string): Promise<boolean> {
  const used = await User.updateOne({ _id: userId, 'aiQuota.followUp': key }, { $unset: { 'aiQuota.followUp': 1 } });
  return used.modifiedCount === 1;
}

/**
 * Why a call costs nothing: null when it costs an action. `undo` runs when the
 * free call then fails, so what it spent is given back.
 */
export type AiWaiver = (req: Request, userId: string) => Promise<{ undo?: () => Promise<unknown> } | null>;

/** The gate, with a waiver for the calls that run free. */
export const aiGate = (waiver?: AiWaiver) => async (req: Request, res: Response, next: NextFunction) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "The AI can't be reached right now. Your cookbook is unaffected.", degraded: true });
  }

  const session = await readSession(bearerToken(req)).catch(() => null);
  const user = session?.kind === 'user' ? await User.findById(session.userId) : null;
  if (!user) {
    return res.status(401).json({ error: 'The AI runs on the server, so it needs an account. Sign in to use it.', account: true });
  }
  if (!user.emailVerifiedAt) {
    return res.status(403).json({ error: 'Confirm your email address to use the AI.', unverified: true });
  }
  res.locals.aiUserId = user._id;

  const free = waiver ? await waiver(req, user._id) : null;
  if (free) {
    if (free.undo) res.on('finish', () => {
      if (res.statusCode >= 400) free.undo!().catch(() => undefined);
    });
    return next();
  }

  const pro = user.plan === 'pro';
  if (!(await chargeAi(user._id, new Date(), monthlyLimit(user.plan)))) {
    return res.status(429).json({
      error: pro
        ? `That's ${PRO_AI_PER_MONTH} AI actions this month, the most one account can use. It resets on the 1st; everything else keeps working.`
        : "That was the last AI action this month. It resets on the 1st; everything else keeps working.",
      quota: true,
    });
  }
  if (pro) await alertHeavyUse(user).catch(() => undefined);
  // A failed call is not a spent one.
  res.on('finish', () => {
    if (res.statusCode >= 400) refundAi(user._id).catch(() => undefined);
  });
  res.locals.aiCharged = true;
  next();
};

export const requireAi = aiGate();
