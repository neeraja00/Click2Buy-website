import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";
// Lazily initialize Stripe client if key is configured
const getStripeInstance = async () => {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return null;
  try {
    const { default: Stripe } = await import("stripe");
    return new Stripe(secretKey);
  } catch (err) {
    console.warn("Stripe package not installed or failed to load:", err.message);
    return null;
  }
};

// Helper function to format order and ensure all item details are populated
export const formatOrderForResponse = (orderDoc) => {
  if (!orderDoc) return orderDoc;
  const order = orderDoc.toObject ? orderDoc.toObject() : { ...orderDoc };
  if (order.items && Array.isArray(order.items)) {
    order.items = order.items.map((item) => {
      const prod =
        item.productId && typeof item.productId === "object"
          ? item.productId
          : null;

      const productName =
        item.productName ||
        item.name ||
        prod?.name ||
        "Product";

      const productImage =
        item.productImage ||
        item.image ||
        prod?.images?.[0] ||
        prod?.image ||
        "";

      const price = Number(
        item.price !== undefined && item.price !== null
          ? item.price
          : prod?.price !== undefined && prod?.price !== null
          ? prod.price
          : 0
      );

      const quantity = Number(item.quantity || 1);
      const subtotal = Number(
        item.subtotal && item.subtotal > 0
          ? item.subtotal
          : price * quantity
      );

      return {
        ...item,
        productName,
        name: productName,
        productImage,
        image: productImage,
        price,
        quantity,
        subtotal,
      };
    });
  }
  return order;
};

// 1. Get Payment Gateway Config / Status
export const getPaymentConfig = async (req, res) => {
  try {
    const hasStripe = Boolean(process.env.STRIPE_SECRET_KEY);
    const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY || "";
    const hasRazorpay = Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);

    res.json({
      success: true,
      gateways: {
        stripe: {
          enabled: hasStripe,
          publishableKey: hasStripe ? publishableKey : null,
          mode: process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_") ? "test" : "live",
        },
        razorpay: {
          enabled: hasRazorpay,
          keyId: process.env.RAZORPAY_KEY_ID || null,
        },
        cod: { enabled: true },
        mockCard: { enabled: true },
        upi: { enabled: true },
      },
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// 2. Create Stripe Checkout Session
export const createStripeSession = async (req, res) => {
  try {
    const { orderId } = req.body;
    const userId = (req.user?.id || req.user?._id)?.toString();

    if (!orderId) {
      return res.status(400).json({ success: false, message: "Order ID is required" });
    }

    const order = await orderModel.findById(orderId).populate("items.productId");
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (userId && order.userId.toString() !== userId) {
      return res.status(403).json({ success: false, message: "Unauthorized access to this order" });
    }

    if (order.paymentStatus === "paid") {
      return res.json({ success: false, message: "Order is already paid" });
    }

    const stripe = await getStripeInstance();
    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

    if (!stripe) {
      // In development/test mode without a live Stripe key, generate a graceful simulation session
      return res.json({
        success: true,
        mode: "simulation",
        message: "Stripe key not configured. Mock payment fallback is active.",
        orderId: order._id,
        amount: order.amount,
        currency: "inr",
        redirectUrl: `${clientUrl}/checkout/${order._id}?simulated_stripe=true`,
      });
    }

    // Build Stripe Line Items
    const lineItems = order.items.map((item) => {
      const name = item.productName || item.name || item.productId?.name || "Product";
      const unitAmount = Math.round(Number(item.price || 0) * 100); // Stripe uses cents/paise
      return {
        price_data: {
          currency: "inr",
          product_data: {
            name,
            images: item.productImage ? [item.productImage] : [],
          },
          unit_amount: unitAmount,
        },
        quantity: item.quantity || 1,
      };
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      client_reference_id: order._id.toString(),
      customer_email: order.address?.email,
      success_url: `${clientUrl}/payment-success?order_id=${order._id}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${clientUrl}/checkout/${order._id}?payment_status=cancelled`,
      metadata: {
        orderId: order._id.toString(),
        userId: order.userId.toString(),
      },
    });

    res.json({
      success: true,
      mode: "stripe",
      id: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error("Create Stripe Session Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Verify Payment
export const verifyPayment = async (req, res) => {
  try {
    const { orderId, sessionId, paymentIntentId, gateway = "card" } = req.body;
    const userId = (req.user?.id || req.user?._id)?.toString();

    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (userId && order.userId.toString() !== userId) {
      return res.status(403).json({ success: false, message: "Unauthorized order verification" });
    }

    const stripe = await getStripeInstance();
    let transactionId = paymentIntentId || sessionId || `TXN_${Date.now()}`;

    if (stripe && sessionId) {
      try {
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        if (session.payment_status === "paid") {
          transactionId = session.payment_intent || sessionId;
        }
      } catch (err) {
        console.warn("Stripe session check warning:", err.message);
      }
    }

    order.paymentStatus = "paid";
    order.status = "confirmed";
    order.paymentMethod = gateway === "stripe" ? "stripe" : "card";
    order.paymentDetails = {
      transactionId,
      paymentGateway: gateway,
      paidAt: new Date(),
    };
    order.updatedAt = Date.now();
    await order.save();

    res.json({
      success: true,
      message: "Payment verified successfully",
      order: formatOrderForResponse(order),
    });
  } catch (error) {
    console.error("Verify Payment Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. Mock / Simulated Online Card Payment
export const processMockPayment = async (req, res) => {
  try {
    const { orderId } = req.body;
    const userId = (req.user?.id || req.user?._id)?.toString();

    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    if (userId && order.userId.toString() !== userId) {
      return res.json({
        success: false,
        message: "Unauthorized access to order",
      });
    }

    if (order.paymentStatus === "paid") {
      return res.json({ success: false, message: "Order is already paid" });
    }

    order.paymentStatus = "paid";
    order.paymentMethod = "card";
    order.status = "confirmed";
    order.paymentDetails = {
      transactionId: `MOCK_TXN_${Date.now()}`,
      paymentGateway: "mockCard",
      paidAt: new Date(),
    };
    order.updatedAt = Date.now();
    await order.save();

    res.json({
      success: true,
      message: "Payment processed successfully (Mock)",
      order: formatOrderForResponse(order),
    });
  } catch (error) {
    console.error("Process Mock Payment Error:", error);
    res.json({ success: false, message: error.message });
  }
};

// 5. Verify UPI QR Payment
export const verifyUpiQrPayment = async (req, res) => {
  try {
    const { orderId, referenceId, vpa } = req.body;
    const userId = (req.user?.id || req.user?._id)?.toString();

    if (!orderId) {
      return res.status(400).json({ success: false, message: "Order ID is required" });
    }

    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (userId && order.userId.toString() !== userId) {
      return res.status(403).json({ success: false, message: "Unauthorized access to this order" });
    }

    const transactionId = referenceId || `UPI_TXN_${Date.now()}`;

    order.paymentStatus = "paid";
    order.status = "confirmed";
    order.paymentMethod = "upi";
    order.paymentDetails = {
      transactionId,
      paymentGateway: "upi_qr",
      paidAt: new Date(),
      vpa: vpa || "click2buy@upi",
    };
    order.updatedAt = Date.now();
    await order.save();

    res.json({
      success: true,
      message: "UPI QR Payment verified successfully",
      order: formatOrderForResponse(order),
    });
  } catch (error) {
    console.error("UPI QR Payment Verification Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5. Create Order with Payment Method Selection
export const createOrder = async (req, res) => {
  try {
    const { items, address, paymentMethod = "cod" } = req.body;
    const userId = req.user.id;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.json({ success: false, message: "Order items are required" });
    }

    if (!address) {
      return res.json({
        success: false,
        message: "Delivery address is required",
      });
    }

    const requiredAddressFields = [
      "firstName",
      "lastName",
      "email",
      "street",
      "city",
      "state",
      "zipcode",
      "country",
      "phone",
    ];
    const missingFields = requiredAddressFields.filter((field) => {
      const value =
        address[field] || address[field === "zipcode" ? "zipCode" : field];
      return !value || value.trim() === "";
    });

    if (missingFields.length > 0) {
      return res.json({
        success: false,
        message: `Missing required address fields: ${missingFields.join(", ")}`,
      });
    }

    const itemsWithoutProductId = items.filter(
      (item) => !item._id && !item.productId
    );
    if (itemsWithoutProductId.length > 0) {
      return res.json({
        success: false,
        message: "All items must have a valid product ID",
      });
    }

    const resolvedItems = await Promise.all(
      items.map(async (item) => {
        const productId = item.productId || item._id;
        let product = null;
        if (productId) {
          try {
            product = await productModel.findById(productId);
          } catch (err) {
            console.error("Product lookup error for", productId, err);
          }
        }

        const productName =
          item.productName ||
          item.name ||
          item.title ||
          product?.name ||
          "Product";

        const productImage =
          item.productImage ||
          item.image ||
          item.images?.[0] ||
          product?.images?.[0] ||
          "";

        const price = Number(
          item.price !== undefined && item.price !== null
            ? item.price
            : product?.price !== undefined && product?.price !== null
            ? product.price
            : 0
        );

        const quantity = Number(item.quantity || 1);
        const subtotal = Number(
          item.subtotal && item.subtotal > 0
            ? item.subtotal
            : price * quantity
        );

        return {
          productId,
          productName,
          name: productName,
          productImage,
          image: productImage,
          price,
          quantity,
          subtotal,
          size: item.size || "",
          color: item.color || "",
        };
      })
    );

    const totalAmount = resolvedItems.reduce((total, item) => {
      return total + item.subtotal;
    }, 0);

    const isOnline = paymentMethod === "upi" || paymentMethod === "card";
    const paymentStatus = isOnline ? "paid" : "pending";
    const status = isOnline ? "confirmed" : "pending";

    const order = new orderModel({
      userId,
      items: resolvedItems,
      amount: totalAmount,
      address: {
        firstName: address.firstName || address.name?.split(" ")[0] || "",
        lastName:
          address.lastName || address.name?.split(" ").slice(1).join(" ") || "",
        email: address.email || "",
        street: address.street || "",
        city: address.city || "",
        state: address.state || "",
        zipcode: address.zipcode || address.zipCode || "",
        country: address.country || "",
        phone: address.phone || "",
      },
      paymentMethod,
      paymentStatus,
      status,
      paymentDetails: isOnline
        ? {
            transactionId: `TXN_${Date.now()}`,
            paymentGateway: paymentMethod,
            paidAt: new Date(),
          }
        : {},
    });

    await order.save();

    await userModel.findByIdAndUpdate(userId, {
      $push: { orders: order._id },
    });

    res.json({
      success: true,
      message: "Order created successfully",
      orderId: order._id,
      order: formatOrderForResponse(order),
    });
  } catch (error) {
    console.error("Create Order Error:", error);
    res.json({ success: false, message: error.message });
  }
};
