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
    // mongoose.connect() returns a promise. We await it so
    // the server doesn't start until the DB is ready.
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If the connection fails, we log the error and stop
    // the server. There's no point running without a database.
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
