import mongoose from "mongoose";

// Simple, clean, production-friendly DB connection
export const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URL;

  if (!mongoUri) {
    console.error("❌ MONGODB_URL is missing in .env file");
    return;
  }

  try {
    // Avoid buffering commands when DB is unavailable
    mongoose.set("bufferCommands", false);

    await mongoose.connect(mongoUri);

    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err.message || err);
  }
};
