import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import getClientPromise from "./db";

// Lazily created so importing this module does not require a live database
// (keeps `next build` / CI working without MongoDB).
let authPromise: ReturnType<typeof createAuth> | null = null;

async function createAuth() {
  const client = await getClientPromise();
  return betterAuth({
    database: mongodbAdapter(client.db()),
    emailAndPassword: { enabled: true },
    trustedOrigins: [process.env.BETTER_AUTH_URL ?? "http://localhost:3000"],
  });
}

export function getAuth() {
  if (!authPromise) authPromise = createAuth();
  return authPromise;
}
