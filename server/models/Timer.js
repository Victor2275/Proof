import mongoose from 'mongoose';

/*
 * Kitchen timers, shared live across one account's devices over Socket.io.
 *
 * They are persisted so a server restart resumes a running timer rather than
 * forgetting it: a deploy should not lose a 6-hour bulk ferment.
 *
 * `endTime` is an absolute epoch-milliseconds deadline, so elapsed time keeps
 * counting down correctly across a restart; `remainingMs` is only meaningful while
 * a timer is paused (endTime null).
 */
const timerSchema = new mongoose.Schema({
  ownerId: { type: String, required: true, index: true },
  id: { type: String, required: true },
  name: { type: String, default: 'Timer' },
  endTime: { type: Number, default: null },
  remainingMs: { type: Number, default: 0 },
  hasRung: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

timerSchema.index({ ownerId: 1, id: 1 }, { unique: true });

export const Timer = mongoose.model('Timer', timerSchema);
