import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../app.mjs";
import userModel from "../../models/userModel.js";
import bcrypt from "bcryptjs";

describe("User Authentication & Profile API", () => {
  it("registers a new user successfully", async () => {
    const res = await request(app)
      .post("/api/user/register")
      .send({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
      });

    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.email).toBe("john@example.com");
    expect(res.body.user.name).toBe("John Doe");

    // Verify stored in DB with hashed password
    const userInDb = await userModel.findOne({ email: "john@example.com" });
    expect(userInDb).not.toBeNull();
    expect(userInDb.password).not.toBe("password123");
    const isPasswordCorrect = await bcrypt.compare("password123", userInDb.password);
    expect(isPasswordCorrect).toBe(true);
  });

  it("fails to register with duplicate email", async () => {
    await request(app)
      .post("/api/user/register")
      .send({
        name: "First User",
        email: "duplicate@example.com",
        password: "password123",
      });

    const res = await request(app)
      .post("/api/user/register")
      .send({
        name: "Second User",
        email: "duplicate@example.com",
        password: "password456",
      });

    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain("already exists");
  });

  it("fails to register with invalid email address", async () => {
    const res = await request(app)
      .post("/api/user/register")
      .send({
        name: "Invalid Email",
        email: "invalid-email-string",
        password: "password123",
      });

    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain("valid email");
  });

  it("fails to register with short password", async () => {
    const res = await request(app)
      .post("/api/user/register")
      .send({
        name: "Short Pass",
        email: "short@example.com",
        password: "123",
      });

    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain("at least 6 characters");
  });

  it("logs in existing user with correct credentials", async () => {
    await request(app)
      .post("/api/user/register")
      .send({
        name: "Login User",
        email: "login@example.com",
        password: "secretpassword",
      });

    const res = await request(app)
      .post("/api/user/login")
      .send({
        email: "login@example.com",
        password: "secretpassword",
      });

    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.email).toBe("login@example.com");
  });

  it("fails login with incorrect password", async () => {
    await request(app)
      .post("/api/user/register")
      .send({
        name: "Wrong Pass User",
        email: "wrongpass@example.com",
        password: "correctpassword",
      });

    const res = await request(app)
      .post("/api/user/login")
      .send({
        email: "wrongpass@example.com",
        password: "wrongpassword",
      });

    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain("Invalid credentials");
  });

  it("authenticates admin user via admin login route", async () => {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("AdminPass123!", salt);
    await userModel.create({
      name: "Super Admin",
      email: "admin@test.com",
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });

    const res = await request(app)
      .post("/api/user/admin")
      .send({
        email: "admin@test.com",
        password: "AdminPass123!",
      });

    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.role).toBe("admin");
  });

  it("fetches user profile with valid JWT token", async () => {
    const regRes = await request(app)
      .post("/api/user/register")
      .send({
        name: "Profile User",
        email: "profile@example.com",
        password: "password123",
      });

    const token = regRes.body.token;

    const profileRes = await request(app)
      .get("/api/user/profile")
      .set("Authorization", `Bearer ${token}`);

    expect(profileRes.body.success).toBe(true);
    expect(profileRes.body.user.email).toBe("profile@example.com");
  });
});
