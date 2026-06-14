import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getMyOrders } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import OrderCard from "../../components/OrderCard/OrderCard";
import "./MyOrders.css";

export default function MyOrders() {
  const { user }              = useAuth();
  const navigate              = useNavigate();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    // Redirect to login if not logged in
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await getMyOrders();
        setOrders(res.data.orders);
      } catch (err) {
        setError("Failed to load orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  return (
    <>
      <Navbar />
      <main className="myorders-page">

        <div className="myorders-page__header">
          <h1 className="myorders-page__title">My Orders</h1>
          <p className="myorders-page__subtitle">
            Track and view all your past and current orders.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="myorders-loading">
            <div className="myorders-spinner" />
            <p>Loading your orders...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="myorders-error">⚠️ {error}</div>
        )}

        {/* Orders list */}
        {!loading && !error && (
          orders.length === 0 ? (
            <div className="myorders-page__empty">
              <p>📦 No orders yet!</p>
              <button onClick={() => navigate("/menu")}>
                Order Now
              </button>
            </div>
          ) : (
            <div className="myorders-page__list">
              {orders.map((order) => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          )
        )}

      </main>
      <Footer />
    </>
  );
}
