import { useCart } from "../../context/CartContext";
import "./CartItem.css";

export default function CartItem({ item }) {
  const { addToCart, removeFromCart, deleteFromCart } = useCart();

  return (
    <div className="cart-item">
      {/* Image */}
      <img src={item.image} alt={item.name} className="cart-item__img" />

      {/* Info */}
      <div className="cart-item__info">
        <h4 className="cart-item__name">{item.name}</h4>
        <p className="cart-item__price">₹{item.price} / meal</p>
      </div>

      {/* Quantity Controls */}
      <div className="cart-item__qty">
        <button onClick={() => removeFromCart(item._id)}>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => addToCart(item)}>+</button>
      </div>

      {/* Subtotal */}
      <div className="cart-item__subtotal">
        ₹{item.price * item.quantity}
      </div>

      {/* Delete */}
      <button
        className="cart-item__delete"
        onClick={() => deleteFromCart(item._id)}
      >
        🗑️
      </button>
    </div>
  );
}
