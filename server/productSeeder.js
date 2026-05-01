import mongoose from "mongoose";
import { productModel } from "./src/models/productModel.js";
import dotenv from "dotenv";
dotenv.config();

const shop1 = new mongoose.Types.ObjectId("69ba066a89aaf1d8f62af923");
const shop2 = new mongoose.Types.ObjectId("69ba06ce89aaf1d8f62af927");

const products = [
  // Shop 1 — 10 products
  { productName: "USB-C Charger", shopId: shop1, quantity: 10, unitPrice: 4000, category: "Phones and Accessories", lowstockThreshold: 5, inventoryValue: 40000 },
  { productName: "Wireless Earbuds", shopId: shop1, quantity: 3, unitPrice: 12000, category: "Phones and Accessories", lowstockThreshold: 5, inventoryValue: 36000 },
  { productName: "Phone Case (iPhone 14)", shopId: shop1, quantity: 25, unitPrice: 2500, category: "Phones and Accessories", lowstockThreshold: 10, inventoryValue: 62500 },
  { productName: "Screen Protector", shopId: shop1, quantity: 4, unitPrice: 1500, category: "Phones and Accessories", lowstockThreshold: 10, inventoryValue: 6000 },
  { productName: "Bluetooth Speaker", shopId: shop1, quantity: 8, unitPrice: 18000, category: "Electronics", lowstockThreshold: 5, inventoryValue: 144000 },
  { productName: "Power Bank 10000mAh", shopId: shop1, quantity: 2, unitPrice: 9500, category: "Electronics", lowstockThreshold: 5, inventoryValue: 19000 },
  { productName: "HDMI Cable 2m", shopId: shop1, quantity: 15, unitPrice: 3000, category: "Electronics", lowstockThreshold: 8, inventoryValue: 45000 },
  { productName: "Laptop Stand", shopId: shop1, quantity: 6, unitPrice: 7500, category: "Accessories", lowstockThreshold: 5, inventoryValue: 45000 },
  { productName: "Mechanical Keyboard", shopId: shop1, quantity: 4, unitPrice: 25000, category: "Accessories", lowstockThreshold: 5, inventoryValue: 100000 },
  { productName: "Webcam 1080p", shopId: shop1, quantity: 3, unitPrice: 22000, category: "Electronics", lowstockThreshold: 4, inventoryValue: 66000 },

  // Shop 2 — 10 products
  { productName: "Office Chair", shopId: shop2, quantity: 5, unitPrice: 85000, category: "Furniture", lowstockThreshold: 3, inventoryValue: 425000 },
  { productName: "Standing Desk", shopId: shop2, quantity: 2, unitPrice: 120000, category: "Furniture", lowstockThreshold: 3, inventoryValue: 240000 },
  { productName: "Whiteboard A2", shopId: shop2, quantity: 10, unitPrice: 15000, category: "Stationery", lowstockThreshold: 4, inventoryValue: 150000 },
  { productName: "Ballpoint Pens (Box)", shopId: shop2, quantity: 30, unitPrice: 2000, category: "Stationery", lowstockThreshold: 10, inventoryValue: 60000 },
  { productName: "Printer Paper (Ream)", shopId: shop2, quantity: 3, unitPrice: 3500, category: "Stationery", lowstockThreshold: 5, inventoryValue: 10500 },
  { productName: "LED Desk Lamp", shopId: shop2, quantity: 7, unitPrice: 11000, category: "Electronics", lowstockThreshold: 4, inventoryValue: 77000 },
  { productName: "Extension Cord 4-Way", shopId: shop2, quantity: 12, unitPrice: 4500, category: "Electronics", lowstockThreshold: 6, inventoryValue: 54000 },
  { productName: "Filing Cabinet", shopId: shop2, quantity: 2, unitPrice: 65000, category: "Furniture", lowstockThreshold: 2, inventoryValue: 130000 },
  { productName: "Stapler Heavy Duty", shopId: shop2, quantity: 8, unitPrice: 5500, category: "Stationery", lowstockThreshold: 4, inventoryValue: 44000 },
  { productName: "Laser Printer", shopId: shop2, quantity: 1, unitPrice: 195000, category: "Electronics", lowstockThreshold: 2, inventoryValue: 195000 },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await productModel.deleteMany({ shopId: { $in: [shop1, shop2] } });
  await productModel.insertMany(products);
  console.log(" 20 products seeded successfully");
  process.exit(0);
};

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});