import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getTodayMenu } from "../../services/api";
import "./TodayMenu.css";

const DAY_LABELS = {
  sunday   : "Sunday",
  monday   : "Monday",
  tuesday  : "Tuesday",
  wednesday: "Wednesday",
  thursday : "Thursday",
  friday   : "Friday",
  saturday : "Saturday",
};

export default function TodayMenu() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate              = useNavigate();

  useEffect(() => {
    const fetchToday = async () => {
      try {
        const res = await getTodayMenu();
        setData(res.data);
      } catch (error) {
        console.error("Failed to load today's menu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchToday();
  }, []);

  if (loading) {
    return (
      <section className="today-menu">
        <div className="today-menu__skeleton" />
      </section>
    );
  }

  // If no menu has been set up yet for this week
  if (!data || (!data.veg && !data.nonVeg)) {
    return null; // hide section gracefully
  }

  return (
    <section className="today-menu">
      <div className="today-menu__header">
        <p className="today-menu__label">📅 {DAY_LABELS[data.today]}'s Special</p>
        <h2 className="today-menu__title">Today's Tiffin Menu</h2>
        <p className="today-menu__subtitle">
          Freshly prepared meals for today — order before it's gone!
        </p>
      </div>

      <div className="today-menu__grid">

        {/* Veg Card */}
        {data.veg && (
          <div className="today-menu__card today-menu__card--veg">
            <div className="today-menu__card-header">
              <span className="today-menu__tag today-menu__tag--veg">🟢 VEG</span>
              <h3>Vegetarian Thali</h3>
            </div>
            <div className="today-menu__meal">
              <span className="today-menu__meal-label">☀️ Lunch</span>
              <p>{data.veg.lunch}</p>
            </div>
            <div className="today-menu__meal">
              <span className="today-menu__meal-label">🌙 Dinner</span>
              <p>{data.veg.dinner}</p>
            </div>
          </div>
        )}

        {/* Non-Veg Card */}
        {data.nonVeg && (
          <div className="today-menu__card today-menu__card--nonveg">
            <div className="today-menu__card-header">
              <span className="today-menu__tag today-menu__tag--nonveg">🔴 NON-VEG</span>
              <h3>Non-Vegetarian Thali</h3>
            </div>
            <div className="today-menu__meal">
              <span className="today-menu__meal-label">☀️ Lunch</span>
              <p>{data.nonVeg.lunch}</p>
            </div>
            <div className="today-menu__meal">
              <span className="today-menu__meal-label">🌙 Dinner</span>
              <p>{data.nonVeg.dinner}</p>
            </div>
          </div>
        )}

      </div>

      <div className="today-menu__footer">
        <button
          className="today-menu__btn"
          onClick={() => navigate("/weekly-menu")}
        >
          View Full Weekly Menu →
        </button>
      </div>
    </section>
  );
}
