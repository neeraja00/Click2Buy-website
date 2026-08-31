import { beforeAll, afterAll, beforeEach } from "vitest";
import mongoose from "mongoose";

// Set environment variables for tests
process.env.NODE_ENV = "test";
process.env.JWT_SECRET = process.env.JWT_SECRET || "test_jwt_secret_key_12345";
process.env.ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@click2buy.com";
process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "AdminPass123!";

beforeAll(async () => {
  const uri = process.env.MONGO_URI;
  if (uri && mongoose.connection.readyState === 0) {
    await mongoose.connect(uri);
  }
});

beforeEach(async () => {
  if (mongoose.connection.readyState !== 0) {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
  }
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
});
