import mongoose from "mongoose";

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cache =
  global.mongooseCache ??
  (global.mongooseCache = { connection: null, promise: null });

export async function connectToDatabase() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("MONGO_URI is not configured.");
  }

  if (cache.connection) {
    return cache.connection;
  }

  if (!cache.promise) {
    const databaseName = process.env.DB_NAME?.trim();
    const options = databaseName ? { dbName: databaseName } : {};

    cache.promise = mongoose.connect(uri, options).catch((error: unknown) => {
      cache.promise = null;
      throw error;
    });
  }

  cache.connection = await cache.promise;
  return cache.connection;
}
