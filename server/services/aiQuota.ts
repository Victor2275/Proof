/*
 * Who may use the AI, and how much: a small free monthly quota, unlimited on
 * paid.
 *
 * Every AI call costs money, so the routes are open without limit to Pro
 * accounts (the owner's among them), and to other accounts with a confirmed
 * email as an allowance of FREE_AI_PER_MONTH
 * actions — import, restructure and substitutions all draw on the one count.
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

export const FREE_AI_PER_MONTH = 5;

export const currentPeriod = (now = new Date()) => now.toISOString().slice(0, 7);

type QuotaUser = { plan?: string; aiQuota?: { period?: string; used?: number } };

/** What the account holder sees: used this month, and the limit (null when there is none). */
export function aiAllowance(user: QuotaUser, now = new Date()) {
  const period = currentPeriod(now);
  const used = user.aiQuota?.period === period ? user.aiQuota.used ?? 0 : 0;
  return { used, limit: user.plan === 'pro' ? null : FREE_AI_PER_MONTH, period };
}

/** Spends one action if the month has one left. Atomic, so racing requests cannot overspend. */
export async function chargeAi(userId: string, now = new Date()): Promise<boolean> {
  const period = currentPeriod(now);
  // A new month: the first action of it starts the count again.
  const reset = await User.updateOne(
    { _id: userId, 'aiQuota.period': { $ne: period } },
    { $set: { 'aiQuota.period': period, 'aiQuota.used': 1 } },
  );
  if (reset.modifiedCount === 1) return true;
  const spent = await User.updateOne(
    { _id: userId, 'aiQuota.period': period, 'aiQuota.used': { $lt: FREE_AI_PER_MONTH } },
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
  if (user.plan === 'pro') return next();

  const free = waiver ? await waiver(req, user._id) : null;
  if (free) {
    if (free.undo) res.on('finish', () => {
      if (res.statusCode >= 400) free.undo!().catch(() => undefined);
    });
    return next();
  }

  if (!(await chargeAi(user._id))) {
    return res.status(429).json({
      error: "That was the last AI action this month. It resets on the 1st; everything else keeps working.",
      quota: true,
    });
  }
  // A failed call is not a spent one.
  res.on('finish', () => {
    if (res.statusCode >= 400) refundAi(user._id).catch(() => undefined);
  });
  res.locals.aiCharged = true;
  next();
};

export const requireAi = aiGate();
