import { useState, useEffect } from "react";
import { getWeeklyMenu } from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./WeeklyMenu.css";

const DAYS = [
  { key: "monday",    label: "Monday"    },
  { key: "tuesday",   label: "Tuesday"   },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday",  label: "Thursday"  },
  { key: "friday",    label: "Friday"    },
  { key: "saturday",  label: "Saturday"  },
  { key: "sunday",    label: "Sunday"    },
];

const TODAY_KEY = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"][new Date().getDay()];

export default function WeeklyMenu() {
  const [activeTab, setActiveTab] = useState("Veg"); // Veg | Non-Veg
  const [vegMenu, setVegMenu]       = useState(null);
  const [nonVegMenu, setNonVegMenu] = useState(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const res = await getWeeklyMenu();
        setVegMenu(res.data.veg);
        setNonVegMenu(res.data.nonVeg);
      } catch (err) {
        setError("Failed to load weekly menu. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const currentMenu = activeTab === "Veg" ? vegMenu : nonVegMenu;

  return (
    <>
      <Navbar />
      <main className="weekly-page">

        {/* Header */}
        <div className="weekly-page__header">
          <p className="weekly-page__label">📅 Plan your week ahead</p>
          <h1 className="weekly-page__title">Weekly Meal Menu</h1>
          <p className="weekly-page__subtitle">
            Fresh, home-style meals for lunch and dinner — every single day.
          </p>
        </div>

        {/* Tabs: Veg / Non-Veg */}
        <div className="weekly-page__tabs">
          <button
            className={`weekly-page__tab ${activeTab === "Veg" ? "weekly-page__tab--active weekly-page__tab--veg" : ""}`}
            onClick={() => setActiveTab("Veg")}
          >
            🟢 Weekly Veg Menu
          </button>
          <button
            className={`weekly-page__tab ${activeTab === "Non-Veg" ? "weekly-page__tab--active weekly-page__tab--nonveg" : ""}`}
            onClick={() => setActiveTab("Non-Veg")}
          >
            🔴 Weekly Non-Veg Menu
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="weekly-page__loading">
            <div className="weekly-page__spinner" />
            <p>Loading menu...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="weekly-page__error">⚠️ {error}</div>
        )}

        {/* No menu set yet */}
        {!loading && !error && !currentMenu && (
          <div className="weekly-page__empty">
            <p>📋 The {activeTab} menu for this week hasn't been added yet.</p>
            <p className="weekly-page__empty-sub">Please check back soon!</p>
          </div>
        )}

        {/* Menu Table */}
        {!loading && !error && currentMenu && (
          <div className="weekly-page__table">
            {DAYS.map((day) => (
              <div
                key={day.key}
                className={`weekly-row ${day.key === TODAY_KEY ? "weekly-row--today" : ""}`}
              >
                <div className="weekly-row__day">
                  {day.label}
                  {day.key === TODAY_KEY && <span className="weekly-row__badge">Today</span>}
                </div>

                <div className="weekly-row__meal">
                  <span className="weekly-row__meal-label">☀️ Lunch</span>
                  <p>{currentMenu[day.key]?.lunch}</p>
                </div>

                <div className="weekly-row__divider" />

                <div className="weekly-row__meal">
                  <span className="weekly-row__meal-label">🌙 Dinner</span>
                  <p>{currentMenu[day.key]?.dinner}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pricing Section */}
        <div className="weekly-page__pricing">
          <h2 className="weekly-page__pricing-title">Meal Details & Pricing</h2>
          <div className="weekly-page__pricing-grid">
            <div className="pricing-card">
              <span className="pricing-card__icon">☀️</span>
              <h3>Single Lunch</h3>
              <p className="pricing-card__price">₹70 <span>/ meal</span></p>
              <p className="pricing-card__desc">Includes roti/rice, sabzi, dal, salad & pickle</p>
            </div>
            <div className="pricing-card">
              <span className="pricing-card__icon">🌙</span>
              <h3>Single Dinner</h3>
              <p className="pricing-card__price">₹70 <span>/ meal</span></p>
              <p className="pricing-card__desc">Includes roti/rice, sabzi, dal, salad & pickle</p>
            </div>
            <div className="pricing-card pricing-card--highlight">
              <span className="pricing-card__icon">🍱</span>
              <h3>Lunch + Dinner</h3>
              <p className="pricing-card__price">₹130 <span>/ day</span></p>
              <p className="pricing-card__desc">Best value — save ₹10 every day</p>
            </div>
            <div className="pricing-card">
              <span className="pricing-card__icon">🍗</span>
              <h3>Non-Veg Add-on</h3>
              <p className="pricing-card__price">+₹20 <span>/ meal</span></p>
              <p className="pricing-card__desc">Extra charge applies for non-veg thali</p>
            </div>
          </div>
          <p className="weekly-page__pricing-note">
            💡 Want fixed monthly pricing? Check out our <a href="/plans">Subscription Plans</a> and save more!
          </p>
        </div>

      </main>
      <Footer />
    </>
  );
}
