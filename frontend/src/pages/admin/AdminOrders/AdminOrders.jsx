import { useState, useEffect } from "react";
import { getAdminOrders, updateOrderStatus } from "../../../services/api";
import AdminLayout from "../../../components/admin/AdminLayout/AdminLayout";
import "./AdminOrders.css";

const STATUS_OPTIONS = ["Pending", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

const STATUS_COLORS = {
  Pending          : { bg: "#e3f2fd", color: "#1976d2" },
  Preparing        : { bg: "#fff3e0", color: "#ff6b00" },
  "Out for Delivery": { bg: "#f3e5f5", color: "#9c27b0" },
  Delivered        : { bg: "#e8f5e9", color: "#4caf50" },
  Cancelled        : { bg: "#ffebee", color: "#e53935" },
};

export default function AdminOrders() {
  const [orders, setOrders]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [filter, setFilter]     = useState("All");
  const [updating, setUpdating] = useState(null); // order id being updated

  const fetchOrders = async (status) => {
    try {
      setLoading(true);
      const res = await getAdminOrders(status === "All" ? null : status);
      setOrders(res.data.orders);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(filter);
  }, [filter]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdating(orderId);
      await updateOrderStatus(orderId, newStatus);
      // Update locally without re-fetching everything
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    } finally {
      setUpdating(null);
    }
  };

  return (
    <AdminLayout title="Orders">

      {/* Filter tabs */}
      <div className="orders-filters">
        {["All", ...STATUS_OPTIONS].map((s) => (
          <button
            key={s}
            className={`orders-filter ${filter === s ? "orders-filter--active" : ""}`}
            onClick={() => setFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="admin-loading">
          <div className="admin-spinner" />
          <p>Loading orders...</p>
        </div>
      )}

      {/* Error */}
      {error && <div className="admin-error">⚠️ {error}</div>}

      {/* Orders Table */}
      {!loading && !error && (
        orders.length === 0 ? (
          <div className="table-card">
            <p className="empty-text">No orders found.</p>
          </div>
        ) : (
          <div className="table-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Items</th>
                  <th>Address</th>
                  <th>Payment</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => {
                  const style = STATUS_COLORS[o.status] || {};
                  return (
                    <tr key={o._id}>
                      <td className="mono">#{o._id.slice(-6).toUpperCase()}</td>
                      <td>
                        <strong>{o.user?.name || o.address?.fullName}</strong>
                        <br />
                        <span className="sub-text">{o.user?.email}</span>
                      </td>
                      <td>{o.address?.phone}</td>
                      <td>
                        {o.items.map((it, i) => (
                          <div key={i} className="order-item-line">
                            {it.name} <span className="sub-text">x{it.quantity}</span>
                          </div>
                        ))}
                      </td>
                      <td className="address-cell">
                        {o.address?.street}, {o.address?.city} - {o.address?.pincode}
                      </td>
                      <td>{o.paymentMethod}</td>
                      <td><strong>₹{o.totalAmount}</strong></td>
                      <td>
                        {new Date(o.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric"
                        })}
                      </td>
                      <td>
                        <select
                          value={o.status}
                          onChange={(e) => handleStatusChange(o._id, e.target.value)}
                          disabled={updating === o._id}
                          className="status-select"
                          style={{ background: style.bg, color: style.color }}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )
      )}

    </AdminLayout>
  );
}
