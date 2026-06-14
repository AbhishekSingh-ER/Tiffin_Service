import { useState, useEffect } from "react";
import { getAdminSubscriptions, updateSubscriptionStatus } from "../../../services/api";
import AdminLayout from "../../../components/admin/AdminLayout/AdminLayout";
import "./AdminSubscriptions.css";

const STATUS_OPTIONS = ["Active", "Paused", "Cancelled", "Expired"];

const STATUS_COLORS = {
  Active   : { bg: "#e8f5e9", color: "#4caf50" },
  Paused   : { bg: "#fff8e1", color: "#f59e0b" },
  Cancelled: { bg: "#ffebee", color: "#e53935" },
  Expired  : { bg: "#f5f5f5", color: "#999"    },
};

const PLAN_PRICES = {
  "Lunch Only"     : 1800,
  "Dinner Only"    : 1800,
  "Lunch + Dinner" : 3000,
  "Premium"        : 3800,
};

export default function AdminSubscriptions() {
  const [subs, setSubs]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");
  const [filter, setFilter]   = useState("All");
  const [updating, setUpdating] = useState(null);

  const fetchSubs = async (status) => {
    try {
      setLoading(true);
      const res = await getAdminSubscriptions(status === "All" ? null : status);
      setSubs(res.data.subscriptions);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load subscriptions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSubs(filter); }, [filter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdating(id);
      await updateSubscriptionStatus(id, newStatus);
      setSubs((prev) =>
        prev.map((s) => s._id === id ? { ...s, status: newStatus } : s)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    } finally {
      setUpdating(null);
    }
  };

  // Stats
  const activeSubs   = subs.filter((s) => s.status === "Active").length;
  const expiringSoon = subs.filter((s) => {
    if (s.status !== "Active") return false;
    const daysLeft = Math.ceil((new Date(s.endDate) - new Date()) / (1000 * 60 * 60 * 24));
    return daysLeft <= 5 && daysLeft >= 0;
  }).length;
  const totalRevenue = subs
    .filter((s) => s.status !== "Cancelled")
    .reduce((sum, s) => sum + (s.totalAmount || 0), 0);

  return (
    <AdminLayout title="Subscriptions">

      {/* Stat Cards */}
      <div className="sub-stats">
        <div className="sub-stat-card sub-stat-card--active">
          <span className="sub-stat-icon">✅</span>
          <div>
            <div className="sub-stat-value">{activeSubs}</div>
            <div className="sub-stat-label">Active</div>
          </div>
        </div>
        <div className="sub-stat-card sub-stat-card--expiring">
          <span className="sub-stat-icon">⏰</span>
          <div>
            <div className="sub-stat-value">{expiringSoon}</div>
            <div className="sub-stat-label">Expiring Soon</div>
          </div>
        </div>
        <div className="sub-stat-card sub-stat-card--cancelled">
          <span className="sub-stat-icon">❌</span>
          <div>
            <div className="sub-stat-value">{subs.filter((s) => s.status === "Cancelled").length}</div>
            <div className="sub-stat-label">Cancelled</div>
          </div>
        </div>
        <div className="sub-stat-card sub-stat-card--revenue">
          <span className="sub-stat-icon">₹</span>
          <div>
            <div className="sub-stat-value">₹{totalRevenue.toLocaleString("en-IN")}</div>
            <div className="sub-stat-label">Total Revenue</div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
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

      {/* Loading / Error */}
      {loading && (
        <div className="admin-loading">
          <div className="admin-spinner" />
          <p>Loading subscriptions...</p>
        </div>
      )}
      {error && <div className="admin-error">⚠️ {error}</div>}

      {/* Table */}
      {!loading && !error && (
        subs.length === 0 ? (
          <div className="table-card"><p className="empty-text">No subscriptions found.</p></div>
        ) : (
          <div className="table-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Plan</th>
                  <th>Meal Type</th>
                  <th>Amount</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Days Left</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {subs.map((s) => {
                  const style    = STATUS_COLORS[s.status] || {};
                  const daysLeft = Math.ceil((new Date(s.endDate) - new Date()) / (1000*60*60*24));
                  const isExpiring = daysLeft <= 5 && daysLeft >= 0 && s.status === "Active";

                  return (
                    <tr key={s._id}>
                      <td>
                        <div className="customer-name">
                          <div className="customer-avatar">{s.user?.name?.charAt(0).toUpperCase()}</div>
                          <div>
                            <strong>{s.user?.name}</strong>
                            <div className="sub-text">{s.user?.email}</div>
                          </div>
                        </div>
                      </td>
                      <td><strong>{s.plan}</strong></td>
                      <td>
                        <span className={`meal-type-badge ${s.mealType === "Veg" ? "meal-type-badge--veg" : "meal-type-badge--nonveg"}`}>
                          {s.mealType === "Veg" ? "🟢" : "🔴"} {s.mealType}
                        </span>
                      </td>
                      <td><strong>₹{s.totalAmount}</strong></td>
                      <td>
                        {new Date(s.startDate).toLocaleDateString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric"
                        })}
                      </td>
                      <td>
                        {new Date(s.endDate).toLocaleDateString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric"
                        })}
                      </td>
                      <td>
                        <span className={`days-left ${isExpiring ? "days-left--warning" : ""}`}>
                          {daysLeft > 0 ? `${daysLeft}d` : daysLeft === 0 ? "Today" : "Expired"}
                        </span>
                      </td>
                      <td>
                        <select
                          value={s.status}
                          onChange={(e) => handleStatusChange(s._id, e.target.value)}
                          disabled={updating === s._id}
                          className="status-select"
                          style={{ background: style.bg, color: style.color }}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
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
