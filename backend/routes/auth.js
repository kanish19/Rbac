const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 */
router.post("/register", async (req, res) => {
  console.log("Register body:", req.body);

  const { name, email, password, role } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role
    });

    console.log("User created:", user);

    res.json(user);
  } catch (err) {
    console.log("Register error:", err.message);
    res.status(500).json(err.message);
  }
});

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 */
router.post("/login", async (req, res) => {
  console.log("Login body:", req.body);

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    console.log("User found:", user);

    if (!user) return res.status(400).json("User not found");

    const match = await bcrypt.compare(password, user.password);
    console.log("Password match:", match);

    if (!match) return res.status(400).json("Wrong password");

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET
    );

    console.log("Token generated:", token);

    res.json({ token, role: user.role });
  } catch (err) {
    console.log("Login error:", err.message);
    res.status(500).json(err.message);
  }
});

module.exports = router;