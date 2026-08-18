import mongoose from "mongoose";
import { env } from "./env.js";

let isConnected = false;

export default async function connectDB() {
  if (!env.MONGO_URI) throw new Error("MONGO_URI is not configured");

  // Return existing connection if already established
  if (isConnected) {
    return;
  }

  try {
    const db = await mongoose.connect(env.MONGO_URI);
    isConnected = db.connections[0].readyState === 1;
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failure:", error);
    throw error;
  }
}
