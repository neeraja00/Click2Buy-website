import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../../app.mjs";
import productModel from "../../models/productModel.js";

describe("Product Catalog & Query API", () => {
  beforeEach(async () => {
    // Seed test products
    await productModel.create([
      {
        name: "Wireless Noise Cancelling Headphones",
        images: ["https://example.com/headphones.jpg"],
        price: 199.99,
        discountedPercentage: 15,
        stock: 25,
        category: "Electronics",
        brand: "SoundMaster",
        _type: "bestseller",
        isAvailable: true,
        offer: true,
        description: "Premium over-ear headphones with active noise cancellation.",
        tags: ["audio", "bluetooth", "gadgets"],
      },
      {
        name: "Mechanical Gaming Keyboard",
        images: ["https://example.com/keyboard.jpg"],
        price: 89.99,
        discountedPercentage: 0,
        stock: 10,
        category: "Electronics",
        brand: "KeyCrafter",
        _type: "new",
        isAvailable: true,
        offer: false,
        description: "RGB backlit mechanical keyboard with tactile switches.",
        tags: ["gaming", "accessories"],
      },
      {
        name: "Classic Cotton T-Shirt",
        images: ["https://example.com/shirt.jpg"],
        price: 24.99,
        discountedPercentage: 5,
        stock: 50,
        category: "Fashion",
        brand: "UrbanWear",
        _type: "special_offer",
        isAvailable: true,
        offer: true,
        description: "100% organic cotton breathable t-shirt in various sizes.",
        tags: ["apparel", "clothing"],
      },
      {
        name: "Discontinued Antique Watch",
        images: ["https://example.com/watch.jpg"],
        price: 499.99,
        discountedPercentage: 0,
        stock: 0,
        category: "Accessories",
        brand: "ChronoVintage",
        isAvailable: false,
        offer: false,
        description: "Collector edition vintage watch.",
        tags: ["vintage", "luxury"],
      },
    ]);
  });

  it("GET /api/products returns available products", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.products).toHaveLength(3); // excludes isAvailable: false
  });

  it("GET /api/products with category filter returns matching products", async () => {
    const res = await request(app).get("/api/products?category=Fashion");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.products).toHaveLength(1);
    expect(res.body.products[0].name).toBe("Classic Cotton T-Shirt");
  });

  it("GET /api/products with search query searches name and description", async () => {
    const res = await request(app).get("/api/products?_search=Mechanical");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.products).toHaveLength(1);
    expect(res.body.products[0].name).toBe("Mechanical Gaming Keyboard");
  });

  it("GET /api/product/list with pagination returns paginated structure", async () => {
    const res = await request(app).get("/api/product/list?_page=1&_perPage=2");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.products).toHaveLength(2);
    expect(res.body.currentPage).toBe(1);
    expect(res.body.perPage).toBe(2);
    expect(res.body.totalItems).toBe(3);
  });

  it("GET /api/product/single?_id=... returns specific product", async () => {
    const existing = await productModel.findOne({ name: "Mechanical Gaming Keyboard" });
    const res = await request(app).get(`/api/product/single?_id=${existing._id}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.product.name).toBe("Mechanical Gaming Keyboard");
  });

  it("POST /api/product/update-stock updates product stock and soldQuantity", async () => {
    const item = await productModel.findOne({ name: "Mechanical Gaming Keyboard" });
    const res = await request(app)
      .post("/api/product/update-stock")
      .send({
        productId: item._id,
        quantity: 3,
      });

    expect(res.body.success).toBe(true);
    const updated = await productModel.findById(item._id);
    expect(updated.stock).toBe(7);
    expect(updated.soldQuantity).toBe(3);
  });
});
