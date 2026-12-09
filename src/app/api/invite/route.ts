import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import getClientPromise from "@/lib/db";
import { headers } from "next/headers";
import { randomBytes } from "crypto";
import { rateLimit, ensureIndexes } from "@/lib/security";

// POST /api/invite — create a registered invite-link room (valid 24h)
export async function POST() {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!rateLimit(`invite:${session.user.id}`, 20, 60_000))
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const roomId = "ck-" + randomBytes(4).toString("hex");
  const client = await getClientPromise();
  const db = client.db();
  await ensureIndexes(db);
  await db.collection("rooms").insertOne({
    roomId,
    type: "invite",
    ownerId: session.user.id,
    participants: [session.user.id],
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 24 * 3600_000),
  });

  const baseUrl = (process.env.BETTER_AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");
  return NextResponse.json({ roomId, link: `${baseUrl}/room/${roomId}` });
}
