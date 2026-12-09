import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import getClientPromise from "@/lib/db";
import { headers } from "next/headers";
import { RtcTokenBuilder, RtcRole } from "agora-token";
import { rateLimit, ROOM_ID_RE, ensureIndexes, authorizeRoom } from "@/lib/security";

export async function GET(req: NextRequest) {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!rateLimit(`token:${session.user.id}`, 30, 60_000))
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const { searchParams } = new URL(req.url);
  const channelName = searchParams.get("channel");
  if (!channelName || !ROOM_ID_RE.test(channelName))
    return NextResponse.json({ error: "Invalid channel" }, { status: 400 });

  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID;
  const certificate = process.env.AGORA_APP_CERTIFICATE;
  if (!appId || !certificate)
    return NextResponse.json({ error: "Agora credentials missing" }, { status: 500 });

  const client = await getClientPromise();
  const db = client.db();
  await ensureIndexes(db);

  // Only recorded participants (or invite-link holders, capped) get a token.
  const access = await authorizeRoom(db, channelName, session.user.id);
  if (!access.ok) return NextResponse.json({ error: access.error }, { status: access.status });

  // Token is bound to this user's account id (screen share uses a suffixed
  // account), so it cannot be reused to join as someone else.
  const account = searchParams.get("screen") === "1"
    ? `${session.user.id}-screen`
    : session.user.id;

  const privilegeExpire = Math.floor(Date.now() / 1000) + 3600;
  const token = RtcTokenBuilder.buildTokenWithUserAccount(
    appId,
    certificate,
    channelName,
    account,
    RtcRole.PUBLISHER,
    privilegeExpire,
    privilegeExpire
  );

  return NextResponse.json({ token });
}
