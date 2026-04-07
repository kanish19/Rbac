const express = require("express");
const router = express.Router(); // ✅ MUST be at top

const { authMiddleware, authorizeRoles } = require("../middleware/auth");

/**
 * @swagger
 * /admin:
 *   get:
 *     summary: Admin only route
 *     tags: [Protected]
 *     responses:
 *       200:
 *         description: Admin access
 */
router.get("/admin", authMiddleware, authorizeRoles("admin"), (req, res) => {
  res.send("Welcome Admin");
});

/**
 * @swagger
 * /user:
 *   get:
 *     summary: User route
 *     tags: [Protected]
 *     responses:
 *       200:
 *         description: User access
 */
router.get("/user", authMiddleware, authorizeRoles("user", "admin"), (req, res) => {
  res.send("Welcome User");
});

module.exports = router;