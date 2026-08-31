import express from "express";
import cors from "cors";
import "dotenv/config";

// Route imports
import userRoute from "./routes/userRoute.mjs";
import productRoute from "./routes/productRoute.mjs";
import categoryRoute from "./routes/categoryRoute.mjs";
import brandRoute from "./routes/brandRoute.mjs";
import orderRoute from "./routes/orderRoute.mjs";
import paymentRoute from "./routes/paymentRoute.js";
import checkoutRoute from "./routes/checkout.mjs";
import contactRoute from "./routes/contactRoute.js";
import dashboardRoute from "./routes/dashboardRoute.mjs";

const app = express();

// CORS configuration
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:8000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000',
  process.env.CLIENT_URL,
  process.env.ADMIN_URL,
  ...(process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : [])
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps, curl, or server-to-server)
      if (!origin) return callback(null, true);
      
      // Allow any localhost, configured origin, or *.vercel.app domain
      if (
        process.env.NODE_ENV !== 'production' ||
        allowedOrigins.includes(origin) ||
        origin.endsWith('.vercel.app') ||
        origin.endsWith('.onrender.com')
      ) {
        return callback(null, true);
      }
      return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Default route
app.get("/", (req, res) => {
  res.send(`
    <div style="font-family: Arial, sans-serif; text-align: center; margin-top: 100px;">
      <h1>Welcome to the E-commerce API</h1>
      <p>Server is running in <strong>${process.env.NODE_ENV || 'development'}</strong> mode</p>
      <p>Check the <a href="/api/health">health endpoint</a> for more information</p>
    </div>
  `);
});

// Mount routes
app.use("/", userRoute);
app.use("/", productRoute);
app.use("/", categoryRoute);
app.use("/", brandRoute);
app.use("/", orderRoute);
app.use("/", paymentRoute);
app.use("/", checkoutRoute);
app.use("/", contactRoute);
app.use("/", dashboardRoute);

export default app;
