import { MongoClient, type Db } from "mongodb";

const DB_NAME = "linknamu";

// Reuse one client across dev hot reloads; each new client opens its own
// connection pool to Atlas.
const globalForMongo = globalThis as unknown as {
  mongoClient?: Promise<MongoClient>;
};

function connect(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set (see .env.example)");
  }
  return new MongoClient(uri).connect();
}

export async function getDb(): Promise<Db> {
  globalForMongo.mongoClient ??= connect().catch((error: unknown) => {
    // Forget the failed attempt so the next request retries.
    globalForMongo.mongoClient = undefined;
    throw error;
  });
  return (await globalForMongo.mongoClient).db(DB_NAME);
}
