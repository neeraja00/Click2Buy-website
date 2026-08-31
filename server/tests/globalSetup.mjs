import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

export async function setup() {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongoServer.getUri();
  global.__MONGO_SERVER__ = mongoServer;
}

export async function teardown() {
  if (global.__MONGO_SERVER__) {
    await global.__MONGO_SERVER__.stop();
  }
}
