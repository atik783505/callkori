import { getAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const auth = await getAuth();
  return toNextJsHandler(auth.handler).GET(req);
}

export async function POST(req: NextRequest) {
  const auth = await getAuth();
  return toNextJsHandler(auth.handler).POST(req);
}
