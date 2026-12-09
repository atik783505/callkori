import { NextRequest, NextResponse } from "next/server";
import getClientPromise from "@/lib/db";
import { rateLimit, ensureIndexes } from "@/lib/security";

// POST /api/contact — stores the message in MongoDB (contactMessages)
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`contact:${ip}`, 5, 600_000))
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });

  const body = await req.json().catch(() => ({}));
  const name = String(body.name ?? "").trim().slice(0, 100);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const subject = String(body.subject ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 4000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: "Name, a valid email and a message are required." }, { status: 400 });

  try {
    const client = await getClientPromise();
    const db = client.db();
    await ensureIndexes(db);
    await db.collection("contactMessages").insertOne({
      name, email, subject, message, status: "new", createdAt: new Date(),
    });
  } catch {
    return NextResponse.json(
      { error: "Message could not be saved right now. Please try again later." },
      { status: 503 }
    );
  }
  return NextResponse.json({ success: true });
}
