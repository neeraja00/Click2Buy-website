import mongoose from "mongoose";
import "dotenv/config";
import productModel from "./models/productModel.js";

const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/click2buy";

const productsToSeed = [
  // ==========================================
  // 1. NEW ARRIVALS (4 flagship products)
  // ==========================================
  {
    name: "Apple MacBook Air M3",
    price: 114900,
    discountedPercentage: 10,
    description: "Supercharged by M3, the world's most popular laptop is faster and more capable than ever with up to 18 hours of battery life.",
    category: "Electronics",
    brand: "Apple",
    stock: 35,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "new_arrivals",
    badge: true,
    isAvailable: true,
    tags: ["laptop", "apple", "macbook", "m3", "tech"]
  },
  {
    name: "Google Pixel 8 Pro",
    price: 89999,
    discountedPercentage: 15,
    description: "The most powerful Pixel yet with Google Tensor G3, revolutionary AI camera capabilities, and stunning Super Actua display.",
    category: "Electronics",
    brand: "Google",
    stock: 45,
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "new_arrivals",
    badge: true,
    isAvailable: true,
    tags: ["smartphone", "android", "pixel", "google"]
  },
  {
    name: "Sonos Era 300 Wireless Speaker",
    price: 49999,
    discountedPercentage: 12,
    description: "Next-generation smart speaker with spatial audio and Dolby Atmos, bringing acoustic immersion directly to your living space.",
    category: "Electronics",
    brand: "Sonos",
    stock: 25,
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "new_arrivals",
    badge: true,
    isAvailable: true,
    tags: ["audio", "speaker", "sonos", "spatial-audio"]
  },
  {
    name: "Fitbit Charge 6 Fitness Tracker",
    price: 14999,
    discountedPercentage: 18,
    description: "Advanced health and fitness wristband with built-in GPS, 40+ exercise modes, and Google Maps & Wallet integration.",
    category: "Electronics",
    brand: "Fitbit",
    stock: 60,
    images: [
      "https://images.unsplash.com/photo-1576243345690-8e4b78e4fe96?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "new_arrivals",
    badge: true,
    isAvailable: true,
    tags: ["fitness", "wearable", "smartwatch", "health"]
  },

  // ==========================================
  // 2. BEST SELLERS (Most bought 4 products)
  // ==========================================
  {
    name: "Apple iPhone 15 Pro Max",
    price: 159900,
    discountedPercentage: 8,
    description: "Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful 5x optical zoom camera.",
    category: "Electronics",
    brand: "Apple",
    stock: 80,
    salesCount: 1420,
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "best_sellers",
    badge: true,
    isAvailable: true,
    tags: ["smartphone", "apple", "iphone", "flagship"]
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    price: 29990,
    discountedPercentage: 15,
    description: "Industry-leading noise cancellation engineered with two processors and eight microphones for unprecedented quiet and crystal-clear sound.",
    category: "Electronics",
    brand: "Sony",
    stock: 120,
    salesCount: 980,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "best_sellers",
    badge: true,
    isAvailable: true,
    tags: ["headphones", "audio", "sony", "anc"]
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    price: 129999,
    discountedPercentage: 10,
    description: "Galaxy AI is here. Epic titanium armor frame with 200MP camera resolution and built-in S Pen.",
    category: "Electronics",
    brand: "Samsung",
    stock: 90,
    salesCount: 870,
    images: [
      "https://images.unsplash.com/photo-1610945265078-386f3b589b96?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "best_sellers",
    badge: true,
    isAvailable: true,
    tags: ["smartphone", "android", "samsung", "ai"]
  },
  {
    name: "Sony PlayStation 5 Console",
    price: 54990,
    discountedPercentage: 5,
    description: "Experience lightning-fast loading with an ultra-high speed SSD, haptic feedback, and breathtaking 4K gaming immersion.",
    category: "Electronics",
    brand: "Sony",
    stock: 50,
    salesCount: 1650,
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "best_sellers",
    badge: true,
    isAvailable: true,
    tags: ["gaming", "console", "ps5", "sony"]
  },

  // ==========================================
  // 3. SPECIAL OFFERS (Buy 1 Get 1, 40% Off, 30% Off)
  // ==========================================
  {
    name: "Ray-Ban Aviator Classic Sunglasses",
    price: 9990,
    discountedPercentage: 40,
    offer: true,
    offerType: "40% OFF - First Time User Deal",
    offerLabel: "40% OFF",
    offerEligibility: "first_time_user",
    description: "Special First Time User Welcome Offer: Get 40% off instantly on iconic teardrop shape frames with crystal lenses and 100% UV protection.",
    category: "Accessories",
    brand: "Ray-Ban",
    stock: 65,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "offers",
    badge: true,
    isAvailable: true,
    tags: ["sunglasses", "accessories", "rayban", "fashion"]
  },
  {
    name: "Nike Air Jordan 1 Low Retro",
    price: 12995,
    discountedPercentage: 50,
    offer: true,
    offerType: "BUY 1 GET 1 FREE - Weekend Special",
    offerLabel: "BUY 1 GET 1",
    offerEligibility: "all_users",
    description: "Limited Weekend Promotion: Buy 1 Get 1 Free on Jordan Retro editions. Timeless basketball heritage meets modern street comfort.",
    category: "Fashion",
    brand: "Nike",
    stock: 40,
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "offers",
    badge: true,
    isAvailable: true,
    tags: ["sneakers", "nike", "jordan", "fashion"]
  },
  {
    name: "Apple Watch Series 9 GPS 45mm",
    price: 44900,
    discountedPercentage: 30,
    offer: true,
    offerType: "30% OFF - Member Exclusive Deal",
    offerLabel: "30% OFF",
    offerEligibility: "member_exclusive",
    description: "Exclusive 30% discount for registered Click2Buy members! Features double tap gesture, brightest display, and advanced health tracking.",
    category: "Electronics",
    brand: "Apple",
    stock: 55,
    images: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "offers",
    badge: true,
    isAvailable: true,
    tags: ["smartwatch", "apple", "watch", "health"]
  },
  {
    name: "Dyson Supersonic Hair Dryer",
    price: 34900,
    discountedPercentage: 35,
    offer: true,
    offerType: "35% OFF - Flash Sale Exclusive",
    offerLabel: "35% OFF",
    offerEligibility: "flash_sale",
    description: "Special Flash Sale Discount: Fast drying with no extreme heat. Engineered for different hair types with magnetic styling attachments.",
    category: "Home & Kitchen",
    brand: "Dyson",
    stock: 30,
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&auto=format&fit=crop&q=80"
    ],
    _type: "offers",
    badge: true,
    isAvailable: true,
    tags: ["dyson", "hairdryer", "grooming", "appliances"]
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", MONGO_URI);

    // Update existing products with broken URLs or insert fresh ones
    for (const p of productsToSeed) {
      await productModel.findOneAndUpdate(
        { name: p.name },
        { $set: p },
        { upsert: true, new: true }
      );
      console.log(`✓ Upserted product: ${p.name} [Type: ${p._type}] [Images: ${p.images.length}]`);
    }

    // Also update any remaining products that had broken unsplash URLs to have reliable fallback images
    const fallbackImage = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80";
    await productModel.updateMany(
      { "images.0": { $regex: "images.unsplash.com/photo-1584990347449" } },
      {
        $set: {
          images: [
            "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop&q=80"
          ]
        }
      }
    );

    // Update Ninja Air Fryer
    await productModel.updateMany(
      { name: "Ninja Air Fryer" },
      {
        $set: {
          images: [
            "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&auto=format&fit=crop&q=80"
          ]
        }
      }
    );

    // Update Running Hydration Vest
    await productModel.updateMany(
      { name: "Running Hydration Vest" },
      {
        $set: {
          images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1546938576-6e6a64f317cc?w=600&auto=format&fit=crop&q=80"
          ]
        }
      }
    );

    // Update Carbon Fiber Tennis Racket
    await productModel.updateMany(
      { name: "Carbon Fiber Tennis Racket" },
      {
        $set: {
          images: [
            "https://images.unsplash.com/photo-1617083934555-563d1416b6a9?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&auto=format&fit=crop&q=80"
          ]
        }
      }
    );

    console.log("Database update and seed complete!");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
