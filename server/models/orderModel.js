import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true,
      },
      productName: {
        type: String,
      },
      name: {
        type: String,
      },
      productImage: {
        type: String,
      },
      image: {
        type: String,
      },
      price: {
        type: Number,
        default: 0,
      },
      quantity: {
        type: Number,
        default: 1,
      },
      subtotal: {
        type: Number,
      },
      size: {
        type: String,
      },
      color: {
        type: String,
      },
    },
  ],
  amount: {
    type: Number,
    required: true,
  },
  address: {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    street: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    zipcode: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
  },
  status: {
    type: String,
    enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
    default: "pending",
  },
  paymentMethod: {
    type: String,
    enum: ["cod", "card", "paypal", "upi", "stripe", "razorpay"],
    default: "cod",
  },
  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed", "refunded"],
    default: "pending",
  },
  paymentDetails: {
    transactionId: { type: String, default: "" },
    paymentGateway: { type: String, default: "" },
    paidAt: { type: Date },
    receiptUrl: { type: String, default: "" },
    rawResponse: { type: Object, default: {} },
  },
  date: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

orderSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  if (this.items && Array.isArray(this.items)) {
    this.items.forEach((item) => {
      if (!item.productName && item.name) {
        item.productName = item.name;
      }
      if (!item.name && item.productName) {
        item.name = item.productName;
      }
      if (!item.productImage && item.image) {
        item.productImage = item.image;
      }
      if (!item.image && item.productImage) {
        item.image = item.productImage;
      }
      if (typeof item.subtotal !== "number" || isNaN(item.subtotal) || item.subtotal === 0) {
        item.subtotal = (Number(item.price) || 0) * (Number(item.quantity) || 1);
      }
    });
  }
  next();
});

const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);

export default orderModel;
