import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import getClientPromise from "@/lib/db";
import { headers } from "next/headers";
import { randomBytes } from "crypto";
import { ObjectId } from "mongodb";
import { rateLimit, ensureIndexes } from "@/lib/security";

// POST /api/call — caller creates a call invite for an accepted friend only
export async function POST(req: NextRequest) {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!rateLimit(`call:${session.user.id}`, 10, 60_000))
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const body = await req.json().catch(() => ({}));
  const toUserId = String(body.toUserId ?? "");
  if (!toUserId) return NextResponse.json({ error: "toUserId required" }, { status: 400 });
  if (toUserId === session.user.id)
    return NextResponse.json({ error: "You cannot call yourself" }, { status: 400 });

  const client = await getClientPromise();
  const db = client.db();
  await ensureIndexes(db);

  let recipientOid: ObjectId;
  try { recipientOid = new ObjectId(toUserId); } catch {
    return NextResponse.json({ error: "Invalid user id" }, { status: 400 });
  }
  const recipient = await db.collection("user").findOne({ _id: recipientOid });
  if (!recipient) return NextResponse.json({ error: "User not found" }, { status: 404 });
  const canonicalTo = String(recipient._id);

  const friendship = await db.collection("friendRequests").findOne({
    status: "accepted",
    $or: [
      { from: session.user.id, to: canonicalTo },
      { from: canonicalTo, to: session.user.id },
    ],
  });
  if (!friendship)
    return NextResponse.json({ error: "You can only call accepted friends" }, { status: 403 });

  const roomId = "ck-" + randomBytes(4).toString("hex");

  await db.collection("callInvites").deleteMany({
    $or: [
      { from: session.user.id, to: canonicalTo },
      { from: canonicalTo, to: session.user.id },
    ],
  });

  await db.collection("rooms").insertOne({
    roomId,
    type: "call",
    ownerId: session.user.id,
    participants: [session.user.id, canonicalTo],
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 2 * 3600_000),
  });

  await db.collection("callInvites").insertOne({
    from: session.user.id,
    fromName: session.user.name,
    to: canonicalTo,
    roomId,
    status: "ringing",
    createdAt: new Date(),
  });

  return NextResponse.json({ roomId });
}

// GET /api/call — incoming call for the current user (invites expire via TTL)
export async function GET() {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const client = await getClientPromise();
  const db = client.db();
  await ensureIndexes(db);

  const invite = await db.collection("callInvites").findOne({
    to: session.user.id,
    status: "ringing",
    createdAt: { $gte: new Date(Date.now() - 60_000) },
  });
  if (!invite) return NextResponse.json({ call: null });

  return NextResponse.json({
    call: {
      id: String(invite._id),
      from: invite.from,
      fromName: invite.fromName,
      roomId: invite.roomId,
    },
  });
}

// PATCH /api/call — only the recipient may accept or decline
export async function PATCH(req: NextRequest) {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { callId, action } = body;
  if (!callId || !["accept", "decline"].includes(action))
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  let oid: ObjectId;
  try { oid = new ObjectId(callId); } catch {
    return NextResponse.json({ error: "Invalid callId" }, { status: 400 });
  }

  const client = await getClientPromise();
  const db = client.db();
  const invite = await db.collection("callInvites").findOne({ _id: oid });
  if (!invite) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (String(invite.to) !== session.user.id)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await db.collection("callInvites").deleteOne({ _id: oid });
  return NextResponse.json({ success: true, action });
}
