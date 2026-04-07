const jwt = require("jsonwebtoken");

// 🔐 Auth middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  console.log("Token received:", token);

  if (!token) {
    return res.status(401).json("No token provided");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded user:", decoded);

    req.user = decoded;
    next();
  } catch (err) {
    console.log("Invalid token ❌");
    return res.status(401).json("Invalid token");
  }
};

// 🛡️ Role-based middleware
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    console.log("User role:", req.user?.role);
    console.log("Allowed roles:", roles);

    if (!req.user || !roles.includes(req.user.role)) {
      console.log("Access denied ❌");
      return res.status(403).json("Access denied");
    }

    console.log("Access granted ✅");
    next();
  };
};

module.exports = { authMiddleware, authorizeRoles };