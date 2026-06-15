const bcrypt    = require("bcryptjs");
const User      = require("../models/User");
const OTP       = require("../models/OTP");
const sendEmail = require("../utils/sendEmail");

// ── Helper: generate 6-digit OTP ──
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// @route  POST /api/auth/forgot-password
// @desc   Send OTP to user's email
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Please enter your email address" });
    }

    // Check if user exists
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "No account found with this email" });
    }

    // Delete any existing OTP for this email
    await OTP.deleteMany({ email: email.toLowerCase() });

    // Generate new OTP
    const otp = generateOTP();

    // Save OTP to database (expires in 10 minutes)
    await OTP.create({ email: email.toLowerCase(), otp });

    // Send OTP via email
    await sendEmail({
      to     : email,
      subject: "🔐 Tiffin Service — Password Reset OTP",
      html   : `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto;">
          <div style="background: #ff6b00; padding: 20px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">🍱 Tiffin Service</h1>
          </div>
          <div style="background: #fff; padding: 30px; border: 1px solid #f0f0f0; border-radius: 0 0 10px 10px;">
            <h2 style="color: #1a1a1a;">Password Reset Request</h2>
            <p style="color: #555;">Hi <strong>${user.name}</strong>,</p>
            <p style="color: #555;">We received a request to reset your password. Use the OTP below:</p>
            <div style="background: #fff3e0; border: 2px dashed #ff6b00; border-radius: 10px; padding: 20px; text-align: center; margin: 20px 0;">
              <p style="margin: 0; font-size: 13px; color: #888;">Your One-Time Password</p>
              <h1 style="color: #ff6b00; letter-spacing: 10px; margin: 10px 0; font-size: 36px;">${otp}</h1>
              <p style="margin: 0; font-size: 12px; color: #aaa;">⏰ Valid for 10 minutes only</p>
            </div>
            <p style="color: #888; font-size: 13px;">If you didn't request this, please ignore this email. Your password will not be changed.</p>
          </div>
        </div>
      `,
    });

    res.json({ message: "OTP sent to your email address" });

  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ message: "Failed to send OTP. Please try again." });
  }
};

// @route  POST /api/auth/verify-otp
// @desc   Verify OTP entered by user
const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    const record = await OTP.findOne({ email: email.toLowerCase() });

    if (!record) {
      return res.status(400).json({ message: "OTP has expired. Please request a new one." });
    }

    if (record.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP. Please check and try again." });
    }

    res.json({ message: "OTP verified successfully", verified: true });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  POST /api/auth/reset-password
// @desc   Reset password after OTP verification
const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    // Verify OTP one more time
    const record = await OTP.findOne({ email: email.toLowerCase() });
    if (!record || record.otp !== otp) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update password (pre-save hook will hash it)
    user.password = newPassword;
    await user.save();

    // Delete OTP after successful reset
    await OTP.deleteMany({ email: email.toLowerCase() });

    res.json({ message: "Password reset successfully! You can now login." });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { forgotPassword, verifyOTP, resetPassword };
