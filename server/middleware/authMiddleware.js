// ============================================================
// authMiddleware.js — Protect Routes with JWT
// ------------------------------------------------------------
// This middleware sits between the incoming request and the
// controller. It checks if the user sent a valid JWT token.
// If yes, the request goes through. If no, we block it.
//
// Think of it like a bouncer at a club — no valid ID, no entry.
// ============================================================

const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // The standard way to send a JWT is in the Authorization header
  // formatted as: "Bearer <token>"
  // We check if that header exists and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Split "Bearer abc123token" and grab just the token part
      token = req.headers.authorization.split(" ")[1];

      // jwt.verify() decodes the token using our secret key.
      // If the token was tampered with or expired, this throws an error.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the user's info to the request object (minus password).
      // Now any controller that runs after this middleware can
      // access req.user to know WHO is making the request.
      req.user = await User.findById(decoded.id).select("-password");

      // Everything checks out — let the request continue
      next();
    } catch (error) {
      console.error("Token verification failed:", error.message);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

module.exports = protect;
