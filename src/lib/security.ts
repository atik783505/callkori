import type { Db } from "mongodb";

// Simple in-memory rate limiter. NOTE: per-instance only — on serverless each
// instance has its own counter, so this slows abuse but is not a hard quota.
// For production scale, move to Redis/Upstash.
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (b.count >= limit) return false;
  b.count += 1;
  return true;
}

export function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const ROOM_ID_RE = /^ck-[a-f0-9]{6,8}$/;

let indexesPromise: Promise<void> | null = null;

// Create indexes lazily, once per instance. Failures (e.g. pre-existing
// duplicate friend pairs blocking the unique index) are logged, not fatal.
export function ensureIndexes(db: Db): Promise<void> {
  if (!indexesPromise) {
    indexesPromise = (async () => {
      const jobs: Promise<unknown>[] = [
        db.collection("rooms").createIndex({ roomId: 1 }, { unique: true }),
        db.collection("rooms").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
        db.collection("callInvites").createIndex({ to: 1, createdAt: -1 }),
        db.collection("callInvites").createIndex({ createdAt: 1 }, { expireAfterSeconds: 120 }),
        db.collection("friendRequests").createIndex({ from: 1, to: 1 }, { unique: true }),
        db.collection("friendRequests").createIndex({ to: 1, status: 1 }),
        db.collection("roomMessages").createIndex({ roomId: 1, createdAt: 1 }),
        db.collection("roomMessages").createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 }),
        db.collection("contactMessages").createIndex({ createdAt: -1 }),
      ];
      const results = await Promise.allSettled(jobs);
      for (const r of results) {
        if (r.status === "rejected") console.warn("index creation skipped:", r.reason?.message ?? r.reason);
      }
    })();
  }
  return indexesPromise;
}

// A user may enter a room if they are a recorded participant. For invite-link
// rooms, possessing the link is the invitation: first token request adds the
// user as participant (capped). Call rooms are strict: only the two parties.
export async function authorizeRoom(
  db: Db,
  roomId: string,
  userId: string
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const room = await db.collection("rooms").findOne({ roomId });
  if (!room) return { ok: false, status: 404, error: "Room not found or expired. Create a new invite link." };
  if (room.expiresAt && new Date(room.expiresAt).getTime() < Date.now())
    return { ok: false, status: 410, error: "Room link expired. Create a new invite link." };
  const participants: string[] = Array.isArray(room.participants) ? room.participants : [];
  if (participants.includes(userId)) return { ok: true };
  if (room.type === "call")
    return { ok: false, status: 403, error: "You are not a participant of this call." };
  if (participants.length >= 16)
    return { ok: false, status: 403, error: "Room is full." };
  await db.collection("rooms").updateOne(
    { roomId },
    { $addToSet: { participants: userId } }
  );
  return { ok: true };
}
