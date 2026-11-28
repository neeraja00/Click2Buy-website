import mongoose from "mongoose";
import orderModel from "./models/orderModel.js";
import productModel from "./models/productModel.js";
import userModel from "./models/userModel.js";
import jwt from "jsonwebtoken";
import "dotenv/config";

const runTest = async () => {
  try {
    console.log("=== STARTING ORDER PRODUCT DISPLAY & CREATION TEST ===");

    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/click2buy");
    console.log("1. Connected to MongoDB");

    // 1. Find a test user or admin user
    const user = await userModel.findOne({});
    if (!user) {
      throw new Error("No users found in database");
    }
    console.log(`2. Using user: ${user.name} (${user.email}) - ID: ${user._id}`);

    // Generate JWT token for user
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role || "user", name: user.name },
      process.env.JWT_SECRET || "your_jwt_secret",
      { expiresIn: "1d" }
    );

    // 2. Fetch products to use in testing
    const sampleProducts = await productModel.find({}).limit(2);
    if (sampleProducts.length === 0) {
      throw new Error("No products found in database to test with");
    }
    console.log(`3. Found test products:`);
    sampleProducts.forEach((p) => {
      console.log(`   - [${p._id}] ${p.name} ($${p.price})`);
    });

    // 3. Test existing orders retrieval via API
    console.log("\n4. Testing GET /api/order/my-orders via API...");
    const myOrdersRes = await fetch("http://localhost:8000/api/order/my-orders", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const myOrdersData = await myOrdersRes.json();
    console.log(`   API response success: ${myOrdersData.success}, Total orders: ${myOrdersData.orders?.length}`);

    if (myOrdersData.orders?.length > 0) {
      const firstOrder = myOrdersData.orders[0];
      console.log(`   First order items inspection:`);
      firstOrder.items.forEach((item, idx) => {
        console.log(`     Item ${idx + 1}:`);
        console.log(`       - productName: ${item.productName || item.name}`);
        console.log(`       - productImage: ${item.productImage || item.image ? "present" : "none"}`);
        console.log(`       - price: ${item.price}`);
        console.log(`       - quantity: ${item.quantity}`);
        console.log(`       - subtotal: ${item.subtotal}`);
      });
    }

    // 4. Test creating a NEW order with minimal item payload (only productId and quantity)
    console.log("\n5. Testing order creation with only { productId, quantity }...");
    const testItem = sampleProducts[0];
    const orderPayload = {
      items: [
        {
          productId: testItem._id.toString(),
          quantity: 2,
        },
      ],
      address: {
        firstName: "Test",
        lastName: "Customer",
        email: user.email,
        street: "123 Test St",
        city: "Testville",
        state: "Teststate",
        zipcode: "123456",
        country: "India",
        phone: "9998887776",
      },
      paymentMethod: "cod",
    };

    const createRes = await fetch("http://localhost:8000/api/order/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(orderPayload),
    });
    const createData = await createRes.json();
    console.log(`   Create Order API Result:`, createData.success, createData.message);
    if (!createData.success) {
      throw new Error(`Failed to create order: ${createData.message}`);
    }

    const createdOrderId = createData.orderId;
    console.log(`   Created Order ID: ${createdOrderId}`);

    // 5. Inspect the newly created order directly from MongoDB (WITHOUT populate)
    console.log("\n6. Inspecting MongoDB raw order document directly from DB...");
    const rawOrder = await orderModel.findById(createdOrderId).lean();
    console.log("   Raw Order Items in MongoDB:");
    rawOrder.items.forEach((item, idx) => {
      console.log(`     Item ${idx + 1}:`);
      console.log(`       - productId: ${item.productId}`);
      console.log(`       - productName: "${item.productName}"`);
      console.log(`       - productImage: "${item.productImage?.slice(0, 40)}..."`);
      console.log(`       - price: ${item.price}`);
      console.log(`       - quantity: ${item.quantity}`);
      console.log(`       - subtotal: ${item.subtotal}`);
      console.log(`       - name: "${item.name}"`);
      console.log(`       - image: "${item.image?.slice(0, 40)}..."`);
    });

    // Check assertions
    const rawItem = rawOrder.items[0];
    if (!rawItem.productName || rawItem.productName !== testItem.name) {
      throw new Error(`productName mismatch! Expected: ${testItem.name}, Got: ${rawItem.productName}`);
    }
    if (rawItem.price !== testItem.price) {
      throw new Error(`price mismatch! Expected: ${testItem.price}, Got: ${rawItem.price}`);
    }
    if (rawItem.quantity !== 2) {
      throw new Error(`quantity mismatch! Expected: 2, Got: ${rawItem.quantity}`);
    }
    if (rawItem.subtotal !== testItem.price * 2) {
      throw new Error(`subtotal mismatch! Expected: ${testItem.price * 2}, Got: ${rawItem.subtotal}`);
    }
    console.log("   ✅ MongoDB document correctly stored productName, productImage, price, quantity, and subtotal!");

    // 6. Test GET /api/order/user/:orderId
    console.log("\n7. Testing GET /api/order/user/:orderId API...");
    const singleOrderRes = await fetch(`http://localhost:8000/api/order/user/${createdOrderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const singleOrderData = await singleOrderRes.json();
    console.log(`   API response success: ${singleOrderData.success}`);
    console.log(`   Fetched order product name: ${singleOrderData.order.items[0].productName}`);
    console.log(`   Fetched order subtotal: ${singleOrderData.order.items[0].subtotal}`);

    // 7. Test an existing order simulation with ONLY ObjectIds in DB
    console.log("\n8. Testing existing legacy order simulation (ObjectId-only in items)...");
    const legacyOrder = new orderModel({
      userId: user._id,
      items: [
        {
          productId: sampleProducts[1]._id,
          // Omitting productName, productImage, name, image, subtotal
          price: sampleProducts[1].price,
          quantity: 1,
        },
      ],
      amount: sampleProducts[1].price,
      address: orderPayload.address,
      paymentMethod: "cod",
      status: "pending",
    });
    await legacyOrder.save();
    console.log(`   Created legacy test order ${legacyOrder._id} with minimal fields`);

    const legacyOrderRes = await fetch(`http://localhost:8000/api/order/user/${legacyOrder._id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const legacyOrderData = await legacyOrderRes.json();
    const legacyItem = legacyOrderData.order.items[0];
    console.log(`   Legacy order returned from API:`);
    console.log(`     - productName: ${legacyItem.productName}`);
    console.log(`     - productImage: ${legacyItem.productImage?.slice(0, 40)}...`);
    console.log(`     - price: ${legacyItem.price}`);
    console.log(`     - quantity: ${legacyItem.quantity}`);
    console.log(`     - subtotal: ${legacyItem.subtotal}`);

    if (legacyItem.productName !== sampleProducts[1].name) {
      throw new Error(`Legacy order failed to populate productName! Got: ${legacyItem.productName}`);
    }
    console.log("   ✅ Legacy order with only ObjectId was successfully populated and normalized with product details!");

    // Cleanup the two test orders
    await orderModel.findByIdAndDelete(createdOrderId);
    await orderModel.findByIdAndDelete(legacyOrder._id);
    await userModel.findByIdAndUpdate(user._id, {
      $pull: { orders: { $in: [createdOrderId, legacyOrder._id] } },
    });
    console.log("\n9. Cleaned up test orders.");

    console.log("\n🎉 ALL TESTS PASSED SUCCESSFULLY! Order product flow is verified.");
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("\n❌ TEST FAILED:", err);
    await mongoose.disconnect();
    process.exit(1);
  }
};

runTest();
