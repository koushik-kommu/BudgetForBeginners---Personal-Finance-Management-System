// ============================================================
// User.js — Mongoose Schema for Users
// ------------------------------------------------------------
// This defines what a "User" looks like in our database.
// Think of a schema like a blueprint — it tells MongoDB
// exactly what fields to expect and what rules to enforce.
// ============================================================

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    // The user's display name
    name: {
      type: String,
      required: [true, "Please add a name"],
    },

    // Email must be unique — no two users can share one
    email: {
      type: String,
      required: [true, "Please add an email"],
      unique: true,
      lowercase: true, // store emails in lowercase to avoid duplicates like "John@Gmail.com" vs "john@gmail.com"
    },

    // We NEVER store plain-text passwords. The pre-save hook
    // below hashes it before it reaches the database.
    password: {
      type: String,
      required: [true, "Please add a password"],
      minlength: 6,
    },
  },
  {
    // This adds "createdAt" and "updatedAt" fields automatically
    timestamps: true,
  }
);

// ============================================================
// Pre-save Hook — Hash the password before saving
// ------------------------------------------------------------
// "pre('save')" runs BEFORE the document is saved to MongoDB.
// We check if the password was modified (so we don't re-hash
// an already-hashed password on updates) and then hash it.
// ============================================================
userSchema.pre("save", async function (next) {
  // If the password field hasn't changed, skip hashing
  if (!this.isModified("password")) {
    next();
  }

  // Generate a "salt" (random data mixed into the hash)
  // 10 is the number of rounds — higher = more secure but slower
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// ============================================================
// Instance Method — Compare passwords during login
// ------------------------------------------------------------
// When a user logs in, we compare the plain-text password they
// typed with the hashed version stored in the database.
// bcrypt.compare() handles this securely.
// ============================================================
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
