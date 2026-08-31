import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../app.mjs";

describe("Health & System API", () => {
  it("GET /api/health returns status 200 and healthy message", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("status", "OK");
    expect(res.body).toHaveProperty("message", "Server is running");
    expect(res.body).toHaveProperty("timestamp");
  });

  it("GET / returns 200 HTML welcome page", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.text).toContain("Welcome to the E-commerce API");
  });
});
