// ============================================================
// db.js — MongoDB Connection
// ------------------------------------------------------------
// This file has ONE job: connect our server to the MongoDB
// database. We keep it separate from server.js so that our
// main file stays clean and each file does one thing.
// ============================================================

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error("Error: MONGO_URI is not defined in environment variables.");
      process.exit(1);
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

