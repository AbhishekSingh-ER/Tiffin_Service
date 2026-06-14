import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { placeOrder } from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./PlaceOrder.css";

const DELIVERY_FEE = 30;

export default function PlaceOrder() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user }   = useAuth();
  const navigate   = useNavigate();

  const [form, setForm] = useState({
    fullName : user?.name  || "",
    phone    : user?.phone || "",
    email    : user?.email || "",
    address  : "",
    city     : "",
    pincode  : "",
    landmark : "",
  });
  const [payment, setPayment] = useState("COD");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const total = cartTotal + DELIVERY_FEE;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fullName || !form.phone || !form.address || !form.city || !form.pincode) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      // Prepare order data for backend
      const orderData = {
        items: cartItems.map((item) => ({
          name    : item.name,
          price   : item.price,
          quantity: item.quantity,
          image   : item.image || "",
        })),
        address: {
          fullName: form.fullName,
          phone   : form.phone,
          street  : form.address,
          city    : form.city,
          pincode : form.pincode,
          landmark: form.landmark,
        },
        totalAmount  : total,
        deliveryFee  : DELIVERY_FEE,
        paymentMethod: payment,
      };

      await placeOrder(orderData);
      clearCart();
      navigate("/my-orders");

    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <div className="placeorder-empty">
          <p>🛒 Your cart is empty!</p>
          <button onClick={() => navigate("/menu")}>Go to Menu</button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="placeorder-page">
        <h1 className="placeorder-page__title">Place Your Order</h1>

        <form className="placeorder-layout" onSubmit={handleSubmit}>

          {/* Left — Delivery Address */}
          <div className="placeorder-form">
            <h2 className="placeorder-form__heading">Delivery Address</h2>

            {error && <div className="placeorder-error">⚠️ {error}</div>}

            <div className="placeorder-row">
              <div className="placeorder-field">
                <label>Full Name *</label>
                <input name="fullName" placeholder="Full name"
                  value={form.fullName} onChange={handleChange} />
              </div>
              <div className="placeorder-field">
                <label>Phone Number *</label>
                <input name="phone" placeholder="Phone number"
                  value={form.phone} onChange={handleChange} />
              </div>
            </div>

            <div className="placeorder-field">
              <label>Email Address</label>
              <input name="email" type="email" placeholder="Email (optional)"
                value={form.email} onChange={handleChange} />
            </div>

            <div className="placeorder-field">
              <label>Full Address *</label>
              <input name="address" placeholder="House no., Street, Area"
                value={form.address} onChange={handleChange} />
            </div>

            <div className="placeorder-row">
              <div className="placeorder-field">
                <label>City *</label>
                <input name="city" placeholder="City"
                  value={form.city} onChange={handleChange} />
              </div>
              <div className="placeorder-field">
                <label>Pincode *</label>
                <input name="pincode" placeholder="Pincode"
                  value={form.pincode} onChange={handleChange} />
              </div>
            </div>

            <div className="placeorder-field">
              <label>Landmark</label>
              <input name="landmark" placeholder="Near landmark (optional)"
                value={form.landmark} onChange={handleChange} />
            </div>

            {/* Payment Method */}
            <h2 className="placeorder-form__heading" style={{ marginTop: 28 }}>
              Payment Method
            </h2>
            <div className="placeorder-payment">
              {[
                { id: "COD",      label: "💵 Cash on Delivery" },
                { id: "Razorpay", label: "💳 Online Payment (Razorpay)" },
              ].map((p) => (
                <label
                  key={p.id}
                  className={`placeorder-payment__option ${payment === p.id ? "placeorder-payment__option--active" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={p.id}
                    checked={payment === p.id}
                    onChange={() => setPayment(p.id)}
                  />
                  {p.label}
                </label>
              ))}
            </div>
          </div>

          {/* Right — Order Summary */}
          <div className="placeorder-summary">
            <h2 className="placeorder-summary__heading">Order Summary</h2>

            <div className="placeorder-summary__items">
              {cartItems.map((item) => (
                <div key={item._id} className="placeorder-summary__item">
                  <img src={item.image} alt={item.name} />
                  <span className="placeorder-summary__item-name">{item.name}</span>
                  <span className="placeorder-summary__item-qty">x{item.quantity}</span>
                  <span className="placeorder-summary__item-price">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="placeorder-summary__divider" />

            <div className="placeorder-summary__row">
              <span>Subtotal</span><span>₹{cartTotal}</span>
            </div>
            <div className="placeorder-summary__row">
              <span>Delivery Fee</span><span>₹{DELIVERY_FEE}</span>
            </div>

            <div className="placeorder-summary__divider" />

            <div className="placeorder-summary__row placeorder-summary__total">
              <span>Total</span><span>₹{total}</span>
            </div>

            <button
              type="submit"
              className="placeorder-submit-btn"
              disabled={loading}
            >
              {loading ? "Placing Order..." : `🛵 Place Order — ₹${total}`}
            </button>
          </div>

        </form>
      </main>
      <Footer />
    </>
  );
}
