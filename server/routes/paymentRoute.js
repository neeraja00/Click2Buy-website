import express from "express";
import {
  processMockPayment,
  createOrder,
  createStripeSession,
  verifyPayment,
  verifyUpiQrPayment,
  getPaymentConfig,
} from "../controllers/paymentController.js";
import userAuth from "../middleware/userAuth.js";

const router = express.Router();

const routeValue = "/api/payment/";

// Gateway configuration info
router.get(`${routeValue}config`, getPaymentConfig);

// Stripe checkout session creation
router.post(
  `${routeValue}create-stripe-session`,
  userAuth,
  createStripeSession
);

// Payment verification endpoint
router.post(
  `${routeValue}verify`,
  userAuth,
  verifyPayment
);

// UPI QR Payment verification endpoint
router.post(
  `${routeValue}verify-upi-qr`,
  userAuth,
  verifyUpiQrPayment
);

// Mock payment route
router.post(
  `${routeValue}process-mock-payment`,
  userAuth,
  processMockPayment
);

// Create order
router.post("/api/order/create", userAuth, createOrder);

export default router;
