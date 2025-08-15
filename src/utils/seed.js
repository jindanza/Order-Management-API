import dotenv from "dotenv";
import { User } from "../models/index.js";
dotenv.config();

export async function ensureSeedAdmin() {
  const email = process.env.ADMIN_EMAIL || "admin@example.com";
  const exists = await User.findOne({ where: { email } });
  if (exists) {
    console.log("Admin already exists");
    return;
  }
  const user = await User.create({
    name: process.env.ADMIN_NAME || "Admin",
    email,
    password: process.env.ADMIN_PASSWORD || "admin123",
    role: "admin",
  });
  console.log("Seeded admin:", user.email);
}
