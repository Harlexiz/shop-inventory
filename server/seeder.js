import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { userModel } from "./src/models/userModel.js";


dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB Inventory database");

    const existing = await userModel.findOne({ email: "admin@example.com" });
    if (existing) {
      console.log("Admin already exists");
      process.exit(0);
    }

  

    await userModel.create({
      name: "Admin",
      email: "admin@example.com",
      password: "#Oladapo2003",
      role: "admin",
    });

    console.log("Admin created successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
};

createAdmin();