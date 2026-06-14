import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Plans.css";

const PLANS = [
  {
    id: 1,
    name: "Lunch Only",
    emoji: "☀️",
    time: "12:00 PM – 2:00 PM",
    price: 1800,
    perMeal: 60,
    color: "#fff8f3",
    border: "#ff6b00",
    popular: false,
    features: [
      "1 meal per day",
      "Monday to Saturday",
      "Roti + Sabzi + Dal + Rice",
      "Salad & Pickle included",
      "Free home delivery",
    ],
  },
  {
    id: 2,
    name: "Dinner Only",
    emoji: "🌙",
    time: "8:00 PM – 10:00 PM",
    price: 1800,
    perMeal: 60,
    color: "#fff8f3",
    border: "#ff6b00",
    popular: false,
    features: [
      "1 meal per day",
      "Monday to Saturday",
      "Roti + Sabzi + Dal + Rice",
      "Salad & Pickle included",
      "Free home delivery",
    ],
  },
  {
    id: 3,
    name: "Lunch + Dinner",
    emoji: "🍱",
    time: "Lunch & Dinner both",
    price: 3000,
    perMeal: 50,
    color: "#fff3e0",
    border: "#ff6b00",
    popular: true,
    features: [
      "2 meals per day",
      "Monday to Saturday",
      "Full thali both meals",
      "Salad, Pickle & Raita",
      "Free home delivery",
      "Save ₹600/month vs separate",
    ],
  },
  {
    id: 4,
    name: "Premium Plan",
    emoji: "👑",
    time: "Lunch & Dinner + Sunday",
    price: 3800,
    perMeal: 45,
    color: "#1a1a1a",
    border: "#ff6b00",
    popular: false,
    dark: true,
    features: [
      "2 meals per day",
      "All 7 days including Sunday",
      "Special weekend menu",
      "Dessert on Sundays",
      "Priority delivery",
      "Dedicated support",
    ],
  },
];

export default function Plans() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <main className="plans-page">

        {/* Header */}
        <div className="plans-page__header">
          <p className="plans-page__label">💰 Simple & Transparent Pricing</p>
          <h1 className="plans-page__title">Choose Your Meal Plan</h1>
          <p className="plans-page__subtitle">
            Subscribe monthly and save more. Fresh homemade meals delivered every day.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="plans-grid">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`plan-card ${plan.popular ? "plan-card--popular" : ""} ${plan.dark ? "plan-card--dark" : ""}`}
              style={{ background: plan.color, borderColor: plan.border }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="plan-card__badge">⭐ Most Popular</div>
              )}

              {/* Header */}
              <div className="plan-card__header">
                <span className="plan-card__emoji">{plan.emoji}</span>
                <h2 className="plan-card__name">{plan.name}</h2>
                <p className="plan-card__time">🕐 {plan.time}</p>
              </div>

              {/* Price */}
              <div className="plan-card__price-box">
                <span className="plan-card__price">₹{plan.price}</span>
                <span className="plan-card__duration">/month</span>
                <p className="plan-card__per-meal">Just ₹{plan.perMeal} per meal</p>
              </div>

              {/* Features */}
              <ul className="plan-card__features">
                {plan.features.map((f, i) => (
                  <li key={i}>
                    <span className="plan-card__check">✓</span> {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className="plan-card__btn"
                onClick={() => navigate("/subscribe", { state: { plan: plan.name } })}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="plans-note">
          <p>🔄 Cancel anytime &nbsp;|&nbsp; 🚚 Free delivery &nbsp;|&nbsp; 📞 24/7 support</p>
        </div>

      </main>
      <Footer />
    </>
  );
}
