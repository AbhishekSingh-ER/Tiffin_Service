import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { createSubscription } from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Subscribe.css";

const PLAN_DETAILS = {
  "Lunch Only"    : { price: 1800, time: "12:00 PM – 2:00 PM",     perMeal: 60, emoji: "☀️" },
  "Dinner Only"   : { price: 1800, time: "8:00 PM – 10:00 PM",     perMeal: 60, emoji: "🌙" },
  "Lunch + Dinner": { price: 3000, time: "Lunch & Dinner both",     perMeal: 50, emoji: "🍱" },
  "Premium Plan"       : { price: 3800, time: "Lunch & Dinner + Sunday", perMeal: 45, emoji: "👑" },
};

export default function Subscribe() {
  const { user }  = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  const planName = location.state?.plan || "Lunch Only";
  const plan     = PLAN_DETAILS[planName] || PLAN_DETAILS["Lunch Only"];

  const [mealType, setMealType] = useState("Veg");
  const [form, setForm] = useState({
    fullName: user?.name    || "",
    phone   : user?.phone   || "",
    street  : user?.address || "",
    city    : "",
    pincode : "",
    landmark: "",
  });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.street || !form.city || !form.pincode) {
      setError("Please fill in all required fields.");
      return;
    }
    try {
      setLoading(true);
      await createSubscription({
        plan    : planName,
        mealType,
        deliveryAddress: form,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to subscribe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ── Not logged in ──
  if (!user) {
    return (
      <>
        <Navbar />
        <div className="subscribe-not-logged-in">
          <div className="subscribe-not-logged-in__card">
            <span>🔒</span>
            <h2>Login Required</h2>
            <p>You need to be logged in to subscribe to a meal plan.</p>
            <Link to="/login" className="subscribe-login-btn">Login to Continue</Link>
            <button className="subscribe-back-btn" onClick={() => navigate("/plans")}>
              ← Back to Plans
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ── Success ──
  if (success) {
    return (
      <>
        <Navbar />
        <div className="subscribe-success">
          <div className="subscribe-success__card">
            <span className="subscribe-success__icon">🎉</span>
            <h2>Subscription Confirmed!</h2>
            <p>You have successfully subscribed to the <strong>{planName}</strong> plan ({mealType}).</p>
            <p className="subscribe-success__sub">
              Your first meal will be delivered starting tomorrow.<br />
              Delivery time: <strong>{plan.time}</strong>
            </p>
            <button className="subscribe-submit-btn" onClick={() => navigate("/")}>
              Go to Home
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ── Main Form ──
  return (
    <>
      <Navbar />
      <main className="subscribe-page">
        <div className="subscribe-layout">

          {/* Left — Plan Summary */}
          <div className="subscribe-plan-card">
            <div className="subscribe-plan-card__top">
              <span className="subscribe-plan-card__emoji">{plan.emoji}</span>
              <h2>{planName}</h2>
              <p className="subscribe-plan-card__time">🕐 {plan.time}</p>
            </div>

            <div className="subscribe-plan-card__price">
              <span className="subscribe-plan-card__amount">₹{plan.price}</span>
              <span className="subscribe-plan-card__duration">/month</span>
              <p className="subscribe-plan-card__per">Just ₹{plan.perMeal} per meal</p>
            </div>

            {/* Meal Type Toggle */}
            <div className="subscribe-meal-type">
              <p>Select Meal Type:</p>
              <div className="subscribe-meal-type__options">
                {["Veg", "Non-Veg"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`subscribe-meal-type__btn ${mealType === type ? "subscribe-meal-type__btn--active" : ""}`}
                    onClick={() => setMealType(type)}
                  >
                    {type === "Veg" ? "🟢" : "🔴"} {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="subscribe-plan-card__summary">
              <div className="subscribe-plan-card__summary-row">
                <span>Plan</span><span>{planName}</span>
              </div>
              <div className="subscribe-plan-card__summary-row">
                <span>Meal Type</span><span>{mealType}</span>
              </div>
              <div className="subscribe-plan-card__summary-row">
                <span>Duration</span><span>30 days</span>
              </div>
              <div className="subscribe-plan-card__summary-divider" />
              <div className="subscribe-plan-card__summary-row subscribe-plan-card__summary-total">
                <span>Total</span><span>₹{plan.price}</span>
              </div>
            </div>
          </div>

          {/* Right — Delivery Form */}
          <div className="subscribe-form-card">
            <h2>Delivery Details</h2>
            <p className="subscribe-form-card__sub">
              We'll deliver your meals to this address every day.
            </p>

            {error && <div className="subscribe-error">⚠️ {error}</div>}

            <form className="subscribe-form" onSubmit={handleSubmit}>
              <div className="subscribe-row">
                <div className="subscribe-field">
                  <label>Full Name *</label>
                  <input name="fullName" value={form.fullName}
                    onChange={handleChange} placeholder="Your full name" />
                </div>
                <div className="subscribe-field">
                  <label>Phone Number *</label>
                  <input name="phone" value={form.phone}
                    onChange={handleChange} placeholder="Your phone number" />
                </div>
              </div>

              <div className="subscribe-field">
                <label>Street Address *</label>
                <input name="street" value={form.street}
                  onChange={handleChange} placeholder="House no., Street, Area" />
              </div>

              <div className="subscribe-row">
                <div className="subscribe-field">
                  <label>City *</label>
                  <input name="city" value={form.city}
                    onChange={handleChange} placeholder="City" />
                </div>
                <div className="subscribe-field">
                  <label>Pincode *</label>
                  <input name="pincode" value={form.pincode}
                    onChange={handleChange} placeholder="Pincode" />
                </div>
              </div>

              <div className="subscribe-field">
                <label>Landmark</label>
                <input name="landmark" value={form.landmark}
                  onChange={handleChange} placeholder="Near landmark (optional)" />
              </div>

              <button type="submit" className="subscribe-submit-btn" disabled={loading}>
                {loading ? "Processing..." : `✅ Subscribe for ₹${plan.price}/month`}
              </button>

              <button type="button" className="subscribe-back-btn"
                onClick={() => navigate("/plans")}>
                ← Back to Plans
              </button>
            </form>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
