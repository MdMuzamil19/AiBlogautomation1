// seed-user.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/user.js"; // adjust path if needed

dotenv.config();

const createUser = async () => {
  try {
    await mongoose.connect(process.env.DATABASE);
    console.log("🟢 Connected to database");

    // hash password before saving
    const hashedPassword = await bcrypt.hash("rrrrrr", 10);

    const user = await User.create({
      email: "ryan@gmail.com",
      password: hashedPassword,
      username: "ryan123",
      name: "Ryan",
    });

    console.log("✅ User created:", user);
    process.exit();
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
};

createUser();
