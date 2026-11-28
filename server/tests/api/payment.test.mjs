import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../../app.mjs";
import productModel from "../../models/productModel.js";
import orderModel from "../../models/orderModel.js";

describe("Payment Gateway Integration API", () => {
  let userToken;
  let testUserId;
  let testProduct;
  let testOrder;

  beforeEach(async () => {
    // 1. Register test user via API so user exists in the collection after beforeEach cleanup
    const userRes = await request(app)
      .post("/api/user/register")
      .send({
        name: "Payment Tester",
        email: `paytester_${Date.now()}_${Math.random()}@example.com`,
        password: "password123",
      });

    userToken = userRes.body.token;
    testUserId = userRes.body.user.id;

    // 2. Create test product
    testProduct = await productModel.create({
      name: "Wireless ANC Headphones",
      images: ["https://example.com/headphones.jpg"],
      price: 2499,
      stock: 20,
      category: "Electronics",
      description: "High quality wireless active noise cancelling headphones",
      isAvailable: true,
    });

    // 3. Create test order
    testOrder = await orderModel.create({
      userId: testUserId,
      items: [
        {
          productId: testProduct._id,
          productName: testProduct.name,
          name: testProduct.name,
          productImage: testProduct.images[0],
          image: testProduct.images[0],
          price: testProduct.price,
          quantity: 1,
          subtotal: 2499,
        },
      ],
      amount: 2499,
      address: {
        firstName: "Payment",
        lastName: "Tester",
        email: "paytester@example.com",
        street: "456 Tech Park",
        city: "Bengaluru",
        state: "Karnataka",
        zipcode: "560001",
        country: "India",
        phone: "9876543210",
      },
      paymentMethod: "stripe",
      paymentStatus: "pending",
      status: "pending",
    });
  });

  it("GET /api/payment/config returns active payment gateways", async () => {
    const res = await request(app).get("/api/payment/config");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.gateways).toBeDefined();
    expect(res.body.gateways.cod.enabled).toBe(true);
    expect(res.body.gateways.mockCard.enabled).toBe(true);
    expect(res.body.gateways.stripe).toBeDefined();
  });

  it("POST /api/payment/create-stripe-session initiates checkout session or graceful simulation", async () => {
    const res = await request(app)
      .post("/api/payment/create-stripe-session")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ orderId: testOrder._id.toString() });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.mode).toBeDefined(); // "stripe" or "simulation"
  });

  it("POST /api/payment/verify updates order paymentStatus to paid", async () => {
    const res = await request(app)
      .post("/api/payment/verify")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        orderId: testOrder._id.toString(),
        gateway: "stripe",
        paymentIntentId: "pi_test_1234567890",
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.order.paymentStatus).toBe("paid");
    expect(res.body.order.status).toBe("confirmed");
  });

  it("POST /api/payment/process-mock-payment simulates successful direct card payment", async () => {
    // Create another unpaid order
    const freshOrder = await orderModel.create({
      userId: testUserId,
      items: [
        {
          productId: testProduct._id,
          productName: testProduct.name,
          name: testProduct.name,
          productImage: testProduct.images[0],
          image: testProduct.images[0],
          price: testProduct.price,
          quantity: 1,
          subtotal: 2499,
        },
      ],
      amount: 2499,
      address: testOrder.address,
      paymentMethod: "card",
      paymentStatus: "pending",
      status: "pending",
    });

    const res = await request(app)
      .post("/api/payment/process-mock-payment")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ orderId: freshOrder._id.toString() });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.order.paymentStatus).toBe("paid");
    expect(res.body.order.status).toBe("confirmed");
  });

  it("POST /api/payment/verify-upi-qr verifies QR payment and updates order status", async () => {
    // Create an order for UPI QR payment
    const upiOrder = await orderModel.create({
      userId: testUserId,
      items: [
        {
          productId: testProduct._id,
          productName: testProduct.name,
          name: testProduct.name,
          productImage: testProduct.images[0],
          image: testProduct.images[0],
          price: testProduct.price,
          quantity: 1,
          subtotal: 2499,
        },
      ],
      amount: 2499,
      address: testOrder.address,
      paymentMethod: "upi",
      paymentStatus: "pending",
      status: "pending",
    });

    const res = await request(app)
      .post("/api/payment/verify-upi-qr")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        orderId: upiOrder._id.toString(),
        referenceId: "UPI_REF_9876543210",
        vpa: "click2buy@upi",
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.order.paymentStatus).toBe("paid");
    expect(res.body.order.status).toBe("confirmed");
    expect(res.body.order.paymentMethod).toBe("upi");
    expect(res.body.order.paymentDetails.transactionId).toBe("UPI_REF_9876543210");
  });
});
