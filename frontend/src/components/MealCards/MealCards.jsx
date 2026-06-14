import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllMenuItems } from "../../services/api";
import { useCart } from "../../context/CartContext";
import "./MealCards.css";

export default function MealCards() {
  const [meals, setMeals]     = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate              = useNavigate();
  const { addToCart, removeFromCart, cartItems } = useCart();

  // ── Fetch only first 4 items for homepage ──
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await getAllMenuItems();
        setMeals(res.data.items.slice(0, 4));
      } catch (error) {
        console.error("Failed to load meals:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMeals();
  }, []);

  return (
    <section className="meals">

      {/* Section Header */}
      <div className="meals__header">
        <div>
          <h2 className="meals__title">Popular Meal Plans</h2>
          <p className="meals__subtitle">
            Choose from our best selling vegetarian and non-vegetarian meal plans.
          </p>
        </div>
        <button
          className="meals__view-btn"
          onClick={() => navigate("/menu")}
        >
          View All Plans
        </button>
      </div>

      {/* Skeleton loading */}
      {loading && (
        <div className="meals__grid">
          {[1,2,3,4].map((i) => (
            <div key={i} className="meal-card meal-card--skeleton">
              <div className="skeleton-img" />
              <div className="skeleton-body">
                <div className="skeleton-line skeleton-line--title" />
                <div className="skeleton-line" />
                <div className="skeleton-line skeleton-line--short" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cards Grid */}
      {!loading && (
        <div className="meals__grid">
          {meals.map((meal) => {
            const cartItem = cartItems.find((i) => i._id === meal._id);
            const qty      = cartItem ? cartItem.quantity : 0;

            return (
              <div key={meal._id} className="meal-card">
                {/* Image */}
                <div className="meal-card__image">
                  <img src={meal.image} alt={meal.name} />
                  <span
                    className="meal-card__tag"
                    style={{
                      background: meal.tag === "VEG" ? "#4caf50" : "#e53935"
                    }}
                  >
                    {meal.tag}
                  </span>
                </div>

                {/* Info */}
                <div className="meal-card__body">
                  <h3 className="meal-card__name">{meal.name}</h3>
                  <p className="meal-card__desc">{meal.description}</p>
                  <div className="meal-card__footer">
                    <span className="meal-card__price">
                      ₹{meal.price}
                      <span className="meal-card__per"> / meal</span>
                    </span>

                    {qty === 0 ? (
                      <button
                        className="meal-card__btn"
                        onClick={() => addToCart(meal)}
                      >
                        + Add
                      </button>
                    ) : (
                      <div className="meal-card__qty">
                        <button onClick={() => removeFromCart(meal._id)}>−</button>
                        <span>{qty}</span>
                        <button onClick={() => addToCart(meal)}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
}
