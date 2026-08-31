import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../../app.mjs";
import userModel from "../../models/userModel.js";
import productModel from "../../models/productModel.js";
import orderModel from "../../models/orderModel.js";

describe("Cart & Order Management API", () => {
  let userToken;
  let userId;
  let sampleProduct;

  beforeEach(async () => {
    // Create user & token
    const userRes = await request(app)
      .post("/api/user/register")
      .send({
        name: "Shopper",
        email: "shopper@example.com",
        password: "password123",
      });

    userToken = userRes.body.token;
    userId = userRes.body.user.id;

    // Create sample product
    sampleProduct = await productModel.create({
      name: "Sneakers Pro",
      images: ["https://example.com/sneakers.jpg"],
      price: 120,
      stock: 15,
      category: "Footwear",
      description: "Comfortable athletic sneakers",
      isAvailable: true,
    });
  });

  it("adds item to user cart and retrieves user cart", async () => {
    // Add to cart
    const addRes = await request(app)
      .post("/api/user/cart/add")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        productId: sampleProduct._id.toString(),
        quantity: 2,
      });

    expect(addRes.body.success).toBe(true);

    // Retrieve cart
    const cartRes = await request(app)
      .get("/api/user/cart")
      .set("Authorization", `Bearer ${userToken}`);

    expect(cartRes.body.success).toBe(true);
    expect(cartRes.body.cart).toBeDefined();
    expect(cartRes.body.cart[sampleProduct._id.toString()]).toBe(2);
  });

  it("creates a customer order successfully", async () => {
    const res = await request(app)
      .post("/api/order/create")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        items: [
          {
            productId: sampleProduct._id,
            name: sampleProduct.name,
            price: sampleProduct.price,
            quantity: 1,
            image: sampleProduct.images[0],
          },
        ],
        amount: 120,
        address: {
          firstName: "John",
          lastName: "Doe",
          email: "shopper@example.com",
          street: "123 Main St",
          city: "Metropolis",
          state: "NY",
          zipcode: "10001",
          country: "USA",
          phone: "555-0199",
        },
        paymentMethod: "cod",
      });

    expect(res.body.success).toBe(true);

    // Check order created in DB
    const orders = await orderModel.find({ userId });
    expect(orders).toHaveLength(1);
    expect(orders[0].amount).toBe(120);
    expect(orders[0].status).toBe("pending");
  });

  it("retrieves user orders list", async () => {
    await orderModel.create({
      userId,
      items: [
        {
          productId: sampleProduct._id,
          name: sampleProduct.name,
          price: sampleProduct.price,
          quantity: 2,
          image: sampleProduct.images[0],
        },
      ],
      amount: 240,
      address: {
        firstName: "John",
        lastName: "Doe",
        email: "shopper@example.com",
        street: "123 Main St",
        city: "Metropolis",
        state: "NY",
        zipcode: "10001",
        country: "USA",
        phone: "555-0199",
      },
      paymentMethod: "cod",
    });

    const res = await request(app)
      .get("/api/order/my-orders")
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.body.success).toBe(true);
    expect(res.body.orders).toHaveLength(1);
    expect(res.body.orders[0].amount).toBe(240);
  });
});
