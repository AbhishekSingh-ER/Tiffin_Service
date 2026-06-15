const express = require("express");
const router  = express.Router();

const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
} = require("../controllers/authController");

const {
  forgotPassword,
  verifyOTP,
  resetPassword,
} = require("../controllers/forgotPasswordController");

const { protect } = require("../middleware/authMiddleware");

// ── Auth Routes ──
router.post("/register", registerUser);
router.post("/login",    loginUser);
router.get("/profile",   protect, getProfile);
router.put("/profile",   protect, updateProfile);

// ── Forgot Password Routes ──
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp",      verifyOTP);
router.post("/reset-password",  resetPassword);

module.exports = router;
