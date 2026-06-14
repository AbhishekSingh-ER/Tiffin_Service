import { useCart } from "../../context/CartContext";
import "./MenuCard.css";

export default function MenuCard({ item }) {
  const { addToCart, removeFromCart, cartItems } = useCart();
  const cartItem = cartItems.find((i) => i._id === item._id);
  const qty      = cartItem ? cartItem.quantity : 0;

  return (
    <div className="menu-card">
      {/* Image */}
      <div className="menu-card__image">
        <img src={item.image} alt={item.name} />
        <span
          className="menu-card__tag"
          style={{ background: item.tag === "VEG" ? "#4caf50" : "#e53935" }}
        >
          {item.tag}
        </span>
      </div>

      {/* Body */}
      <div className="menu-card__body">
        <h3 className="menu-card__name">{item.name}</h3>
        <p className="menu-card__desc">{item.description}</p>

        <div className="menu-card__footer">
          <span className="menu-card__price">
            ₹{item.price}
            <span className="menu-card__per"> / meal</span>
          </span>

          {qty === 0 ? (
            <button
              className="menu-card__add-btn"
              onClick={() => addToCart(item)}
            >
              + Add
            </button>
          ) : (
            <div className="menu-card__qty">
              <button onClick={() => removeFromCart(item._id)}>−</button>
              <span>{qty}</span>
              <button onClick={() => addToCart(item)}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
