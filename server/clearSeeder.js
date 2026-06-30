import mongoose from "mongoose";
import dotenv from "dotenv";
import { productModel } from "./src/models/productModel.js";
import { stockModel } from "./src/models/stockModel.js";
dotenv.config();


const seed = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    await stockModel.deleteMany();
    console.log("Succesfullll")
    process.exit(0);
};

seed().catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
});