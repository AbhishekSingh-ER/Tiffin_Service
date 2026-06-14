import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import CartItem from "../../components/CartItem/CartItem";
import "./Cart.css";

const DELIVERY_FEE = 30;

export default function Cart() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const isEmpty = cartItems.length === 0;
  const total   = cartTotal + (isEmpty ? 0 : DELIVERY_FEE);

  return (
    <>
      <Navbar />
      <main className="cart-page">
        <h1 className="cart-page__title">Your Cart</h1>

        {isEmpty ? (
          <div className="cart-page__empty">
            <p>🛒 Your cart is empty!</p>
            <button className="cart-page__shop-btn" onClick={() => navigate("/menu")}>
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="cart-page__layout">

            {/* Left — Items */}
            <div className="cart-page__items">
              <div className="cart-page__items-header">
                <span>Item</span>
                <span>Qty</span>
                <span>Subtotal</span>
              </div>
              {cartItems.map((item) => (
                <CartItem key={item._id} item={item} />
              ))}
              <button className="cart-page__clear" onClick={clearCart}>
                🗑️ Clear Cart
              </button>
            </div>

            {/* Right — Summary */}
            <div className="cart-page__summary">
              <h2 className="cart-page__summary-title">Order Summary</h2>

              <div className="cart-page__summary-row">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="cart-page__summary-row">
                <span>Delivery Fee</span>
                <span>₹{DELIVERY_FEE}</span>
              </div>
              <div className="cart-page__summary-divider" />
              <div className="cart-page__summary-row cart-page__summary-total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <button
                className="cart-page__checkout-btn"
                onClick={() => navigate("/place-order")}
              >
                Proceed to Checkout →
              </button>

              <button
                className="cart-page__continue-btn"
                onClick={() => navigate("/menu")}
              >
                ← Continue Shopping
              </button>
            </div>

          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
