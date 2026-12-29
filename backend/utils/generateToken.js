// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ generateToken.js

// Load the dependencies used by this module.
import jwt from "jsonwebtoken";

// Define generateTokenAndSetCookie.
const generateTokenAndSetCookie = (userID, res) => {
  const token = jwt.sign({ userID }, process.env.JWT_SECRET_KEY, {
    expiresIn: "15d",
  });

  res.cookie("jwt", token, {
    maxAge: 15 * 24 * 60 * 60 * 1000, // days to milliseconds
    httpOnly: true, // prevent XSS Attacks ~ Cross-Site Scripting Attacks
    sameSite: "strict", // prevent CSRF Attacks ~ Cross-Site Request Forgery Attacks
    secure: process.env.NODE_ENV !== "development",
  });
};

// Export generateTokenAndSetCookie for use elsewhere.
export default generateTokenAndSetCookie;
