import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import getClientPromise from "@/lib/db";
import { headers } from "next/headers";
import { rateLimit, ROOM_ID_RE, ensureIndexes, authorizeRoom } from "@/lib/security";

// Simple polling in-call chat. Messages live 24h (TTL index).
async function guard(roomId: string | null) {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  if (!roomId || !ROOM_ID_RE.test(roomId))
    return { error: NextResponse.json({ error: "Invalid room" }, { status: 400 }) };
  const client = await getClientPromise();
  const db = client.db();
  await ensureIndexes(db);
  const access = await authorizeRoom(db, roomId, session.user.id);
  if (!access.ok) return { error: NextResponse.json({ error: access.error }, { status: access.status }) };
  return { session, db };
}

export async function GET(req: NextRequest) {
  const roomId = new URL(req.url).searchParams.get("roomId");
  const g = await guard(roomId);
  if ("error" in g) return g.error;
  const msgs = await g.db.collection("roomMessages")
    .find({ roomId })
    .sort({ createdAt: 1 })
    .limit(100)
    .toArray();
  return NextResponse.json({
    messages: msgs.map(m => ({
      id: String(m._id),
      userId: m.userId,
      name: m.name,
      text: m.text,
      createdAt: m.createdAt,
    })),
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const roomId = String(body.roomId ?? "");
  const g = await guard(roomId);
  if ("error" in g) return g.error;
  if (!rateLimit(`chat:${g.session.user.id}`, 30, 60_000))
    return NextResponse.json({ error: "Too many messages" }, { status: 429 });
  const text = String(body.text ?? "").trim().slice(0, 500);
  if (!text) return NextResponse.json({ error: "Message is empty" }, { status: 400 });
  const doc = {
    roomId,
    userId: g.session.user.id,
    name: g.session.user.name ?? "User",
    text,
    createdAt: new Date(),
  };
  const res = await g.db.collection("roomMessages").insertOne(doc);
  return NextResponse.json({ message: { id: String(res.insertedId), ...doc } }, { status: 201 });
}
