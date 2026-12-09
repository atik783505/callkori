import { MongoClient } from "mongodb";

// Lazy connection: importing this module must not connect (or throw), so
// `next build` and CI work without a reachable database. The connection is
// created on first use and cached for the life of the instance.
let clientPromise: Promise<MongoClient> | null = null;

export function getClientPromise(): Promise<MongoClient> {
  if (!clientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('Missing "MONGODB_URI"');
    clientPromise = new MongoClient(uri).connect();
  }
  return clientPromise;
}

export default getClientPromise;
