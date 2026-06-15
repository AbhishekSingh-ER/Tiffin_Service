import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const navigate = useNavigate();

  // 3 steps: "email" → "otp" → "password"
  const [step, setStep]     = useState("email");
  const [email, setEmail]   = useState("");
  const [otp, setOtp]       = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState("");
  const [success, setSuccess] = useState("");

  // ── Step 1: Send OTP ──
  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!email) { setError("Please enter your email address."); return; }
    try {
      setLoading(true); setError("");
      await api.post("/auth/forgot-password", { email });
      setSuccess(`OTP sent to ${email}`);
      setStep("otp");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  // ── Step 2: Verify OTP ──
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) { setError("Please enter the 6-digit OTP."); return; }
    try {
      setLoading(true); setError("");
      await api.post("/auth/verify-otp", { email, otp });
      setSuccess("OTP verified! Now set your new password.");
      setStep("password");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP.");
    } finally {
      setLoading(false);
    }
  };

  // ── Step 3: Reset Password ──
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) { setError("Please fill in both fields."); return; }
    if (newPassword.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (newPassword !== confirmPassword) { setError("Passwords do not match."); return; }
    try {
      setLoading(true); setError("");
      await api.post("/auth/reset-password", { email, otp, newPassword });
      setStep("done");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-card">

        {/* Logo */}
        <div className="forgot-logo">
          <span className="forgot-logo-orange">Tiffin</span> Service
        </div>

        {/* Progress Steps */}
        <div className="forgot-steps">
          {["email", "otp", "password"].map((s, i) => (
            <div key={s} className="forgot-steps__item">
              <div className={`forgot-steps__circle ${
                step === s ? "forgot-steps__circle--active" :
                (["email","otp","password"].indexOf(step) > i) || step === "done"
                  ? "forgot-steps__circle--done" : ""
              }`}>
                {(["email","otp","password"].indexOf(step) > i) || step === "done" ? "✓" : i + 1}
              </div>
              <span className="forgot-steps__label">
                {s === "email" ? "Email" : s === "otp" ? "Verify OTP" : "New Password"}
              </span>
              {i < 2 && <div className="forgot-steps__line" />}
            </div>
          ))}
        </div>

        {/* ── Step 1: Enter Email ── */}
        {step === "email" && (
          <>
            <h2 className="forgot-title">Forgot Password?</h2>
            <p className="forgot-subtitle">Enter your registered email and we'll send you an OTP.</p>

            {error   && <div className="forgot-error">⚠️ {error}</div>}

            <form className="forgot-form" onSubmit={handleSendOTP}>
              <div className="forgot-field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                />
              </div>
              <button type="submit" className="forgot-btn" disabled={loading}>
                {loading ? "Sending OTP..." : "Send OTP →"}
              </button>
            </form>

            <p className="forgot-switch">
              Remember your password? <Link to="/login">Login</Link>
            </p>
          </>
        )}

        {/* ── Step 2: Enter OTP ── */}
        {step === "otp" && (
          <>
            <h2 className="forgot-title">Enter OTP</h2>
            <p className="forgot-subtitle">
              We sent a 6-digit OTP to <strong>{email}</strong>
            </p>

            {success && <div className="forgot-success">✅ {success}</div>}
            {error   && <div className="forgot-error">⚠️ {error}</div>}

            <form className="forgot-form" onSubmit={handleVerifyOTP}>
              <div className="forgot-field">
                <label>Enter 6-digit OTP</label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter OTP from your email"
                  value={otp}
                  onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "")); setError(""); }}
                  className="forgot-otp-input"
                />
              </div>
              <button type="submit" className="forgot-btn" disabled={loading}>
                {loading ? "Verifying..." : "Verify OTP →"}
              </button>
            </form>

            <p className="forgot-resend">
              Didn't receive OTP?{" "}
              <button className="forgot-resend-btn" onClick={() => { setStep("email"); setOtp(""); setError(""); setSuccess(""); }}>
                Resend OTP
              </button>
            </p>
          </>
        )}

        {/* ── Step 3: New Password ── */}
        {step === "password" && (
          <>
            <h2 className="forgot-title">Set New Password</h2>
            <p className="forgot-subtitle">Choose a strong password for your account.</p>

            {success && <div className="forgot-success">✅ {success}</div>}
            {error   && <div className="forgot-error">⚠️ {error}</div>}

            <form className="forgot-form" onSubmit={handleResetPassword}>
              <div className="forgot-field">
                <label>New Password</label>
                <input
                  type="password"
                  placeholder="Min. 6 characters"
                  value={newPassword}
                  onChange={(e) => { setNewPassword(e.target.value); setError(""); }}
                />
              </div>
              <div className="forgot-field">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => { setConfirmPassword(e.target.value); setError(""); }}
                />
              </div>
              <button type="submit" className="forgot-btn" disabled={loading}>
                {loading ? "Resetting..." : "Reset Password ✅"}
              </button>
            </form>
          </>
        )}

        {/* ── Done ── */}
        {step === "done" && (
          <div className="forgot-done">
            <span className="forgot-done__icon">🎉</span>
            <h2>Password Reset!</h2>
            <p>Your password has been reset successfully.<br />You can now login with your new password.</p>
            <button className="forgot-btn" onClick={() => navigate("/login")}>
              Go to Login
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
