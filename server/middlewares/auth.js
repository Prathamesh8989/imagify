import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  try {
    // Accept token from either `Authorization` header or `token`
    let token = req.headers.authorization || req.headers.token;

    if (!token) {
      return res.status(401).json({ success: false, message: "No token provided. Please login again." });
    }

    // Handle "Bearer <token>" format
    if (token.startsWith("Bearer ")) {
      token = token.slice(7).trim();
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded || !decoded.id) {
      return res.status(401).json({ success: false, message: "Invalid token. Please login again." });
    }

    // Attach userId to request object
    req.userId = decoded.id;

    // ✅ continue to the controller
    next();
  } catch (error) {
    console.error("❌ Auth Error:", error.message);
    return res.status(401).json({ success: false, message: "Unauthorized. " + error.message });
  }
};

export default userAuth;
