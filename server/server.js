// ============================================================
// server.js — The Main Entry Point
// ------------------------------------------------------------
// This is where everything comes together. We:
// 1. Load environment variables
// 2. Connect to the database
// 3. Set up Express middleware
// 4. Mount our routes
// 5. Start listening for requests
//
// You run this file with: node server.js (or npm run dev)
// ============================================================

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load variables from .env file into process.env
dotenv.config();

// Connect to MongoDB (see config/db.js)
connectDB();

const app = express();

// ---- Middleware ----

// cors() allows our React frontend (running on port 5173) to
// talk to this backend (running on port 5000). Without this,
// the browser would block the requests for security reasons.
app.use(cors());

// express.json() parses incoming JSON request bodies so we
// can access them with req.body. Without this, req.body is undefined.
app.use(express.json());

// ---- Routes ----

// Mount auth routes at /api/auth
// So POST /api/auth/signup and POST /api/auth/login
app.use("/api/auth", require("./routes/authRoutes"));

// Mount transaction routes at /api/transactions
// So GET/POST /api/transactions and DELETE /api/transactions/:id
app.use("/api/transactions", require("./routes/transactionRoutes"));

// A simple test route so you can visit http://localhost:5000
// in your browser and confirm the server is running
app.get("/", (req, res) => {
  res.send("Budget for Beginners API is running...");
});

// ---- Start Server ----

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
