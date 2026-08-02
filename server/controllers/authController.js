const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { isValidEmail, sanitizeInput } = require("../utils/validators");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// POST /api/auth/signup — Register a new user
const signup = async (req, res, next) => {
  try {
    const rawName = req.body.name;
    const rawEmail = req.body.email;
    const password = req.body.password;

    const name = sanitizeInput(rawName);
    const email = sanitizeInput(rawEmail).toLowerCase();

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Please provide a valid email address" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    const user = await User.create({ name, email, password });

    return res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login — Log in an existing user
const login = async (req, res, next) => {
  try {
    const rawEmail = req.body.email;
    const password = req.body.password;

    const email = sanitizeInput(rawEmail).toLowerCase();

    if (!email || !password) {
      return res.status(400).json({ message: "Please provide both email and password" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Please provide a valid email address" });
    }

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      return res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { signup, login };

