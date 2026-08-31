import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../../app.mjs";
import categoryModel from "../../models/categoryModel.js";
import brandModel from "../../models/brandModel.js";

describe("Category & Brand API", () => {
  beforeEach(async () => {
    await categoryModel.create([
      {
        name: "Electronics",
        image: "https://example.com/electronics.jpg",
        description: "Electronic devices and accessories",
        isActive: true,
      },
      {
        name: "Fashion",
        image: "https://example.com/fashion.jpg",
        description: "Apparel and clothing",
        isActive: true,
      },
    ]);

    await brandModel.create([
      {
        name: "Apple",
        image: "https://example.com/apple.jpg",
        description: "Premium tech devices",
        isActive: true,
      },
      {
        name: "Nike",
        image: "https://example.com/nike.jpg",
        description: "Athletic wear & shoes",
        isActive: true,
      },
    ]);
  });

  it("GET /api/category returns list of active categories", async () => {
    const res = await request(app).get("/api/category");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.categories).toHaveLength(2);
  });

  it("GET /api/brand returns list of active brands", async () => {
    const res = await request(app).get("/api/brand");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.brands).toHaveLength(2);
  });
});
