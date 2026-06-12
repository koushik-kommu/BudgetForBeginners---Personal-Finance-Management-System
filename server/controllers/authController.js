// ============================================================
// authController.js — Signup & Login Logic
// ------------------------------------------------------------
// Controllers hold the "business logic" — the actual work that
// happens when someone hits an API endpoint. We keep this
// separate from routes so that routes stay clean and short.
// ============================================================

const User = require("../models/User");
const jwt = require("jsonwebtoken");

// ============================================================
// Helper: Generate a JWT token
// ------------------------------------------------------------
// We call this after a successful signup or login.
// The token contains the user's ID, and it expires in 30 days.
// The frontend will store this token and send it with every
// future request to prove the user is logged in.
// ============================================================
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// ============================================================
// POST /api/auth/signup — Register a new user
// ============================================================
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Basic validation — make sure all fields are filled in
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // Check if someone already registered with this email
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create the user in MongoDB.
    // The password gets hashed automatically by the pre-save hook
    // we defined in the User model — we don't hash it here.
    const user = await User.create({ name, email, password });

    // Send back the user info + a fresh JWT token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({ message: "Server error during signup" });
  }
};

// ============================================================
// POST /api/auth/login — Log in an existing user
// ============================================================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user by email
    const user = await User.findOne({ email });

    // If user exists AND the password matches the hash, log them in.
    // matchPassword() is the method we defined in the User model.
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Server error during login" });
  }
};

module.exports = { signup, login };
