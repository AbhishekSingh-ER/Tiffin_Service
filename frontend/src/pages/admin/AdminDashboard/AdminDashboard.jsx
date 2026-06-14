import { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import { getAdminDashboard } from "../../../services/api";
import AdminLayout from "../../../components/admin/AdminLayout/AdminLayout";
import "./AdminDashboard.css";

const STATUS_COLORS = {
  Delivered       : "#4caf50",
  Pending         : "#2196f3",
  Preparing       : "#ff9800",
  Cancelled       : "#e53935",
  "Out for Delivery": "#9c27b0",
};

export default function AdminDashboard() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAdminDashboard();
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <AdminLayout title="Dashboard">
        <div className="admin-loading">
          <div className="admin-spinner" />
          <p>Loading dashboard...</p>
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout title="Dashboard">
        <div className="admin-error">⚠️ {error}</div>
      </AdminLayout>
    );
  }

  const { stats, ordersByStatus, revenueOverview, ordersByTimeSlot, recentOrders, topMeals, newCustomers, recentReviews } = data;

  // Pie chart data
  const pieData = Object.entries(ordersByStatus).map(([status, count]) => ({
    name : status,
    value: count,
    color: STATUS_COLORS[status] || "#999",
  }));
  const totalPieOrders = pieData.reduce((sum, p) => sum + p.value, 0);

  const lunchPct  = stats.totalOrders ? ((ordersByTimeSlot.lunch  / stats.totalOrders) * 100).toFixed(1) : 0;
  const dinnerPct = stats.totalOrders ? ((ordersByTimeSlot.dinner / stats.totalOrders) * 100).toFixed(1) : 0;

  return (
    <AdminLayout title="Dashboard">

      {/* ── Stat Cards ── */}
      <div className="stat-cards">
        <StatCard icon="🛍️" iconBg="#fff3e0" label="Total Orders" value={stats.totalOrders} />
        <StatCard icon="👥" iconBg="#e8f5e9" label="Total Customers" value={stats.totalCustomers} />
        <StatCard icon="📅" iconBg="#f3e5f5" label="Active Subscriptions" value={stats.activeSubscriptions} />
        <StatCard icon="₹"  iconBg="#fff8e1" label="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString("en-IN")}`} />
      </div>

      {/* ── Charts Row ── */}
      <div className="charts-row">

        {/* Revenue Overview */}
        <div className="chart-card chart-card--wide">
          <div className="chart-card__header">
            <h3>Revenue Overview</h3>
            <span className="chart-card__badge">Last 7 Days</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={revenueOverview}>
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#999" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#999" }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `₹${v >= 1000 ? (v/1000)+'k' : v}`} />
              <Tooltip
                formatter={(value) => [`₹${value}`, "Revenue"]}
                contentStyle={{ borderRadius: 8, border: "1px solid #eee", fontSize: 13 }}
              />
              <Line type="monotone" dataKey="amount" stroke="#ff6b00" strokeWidth={3}
                dot={{ r: 4, fill: "#ff6b00" }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Orders Overview Donut */}
        <div className="chart-card">
          <div className="chart-card__header">
            <h3>Orders Overview</h3>
          </div>
          <div className="donut-wrapper">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <strong>{totalPieOrders}</strong>
              <span>Total</span>
            </div>
          </div>
          <div className="donut-legend">
            {pieData.map((entry) => (
              <div key={entry.name} className="donut-legend__item">
                <span className="donut-legend__dot" style={{ background: entry.color }} />
                <span className="donut-legend__label">{entry.name}</span>
                <span className="donut-legend__value">
                  {entry.value} ({totalPieOrders ? ((entry.value/totalPieOrders)*100).toFixed(1) : 0}%)
                </span>
              </div>
            ))}
            {pieData.length === 0 && <p className="empty-text">No orders yet</p>}
          </div>
        </div>

        {/* Orders by Time Slot */}
        <div className="chart-card">
          <div className="chart-card__header">
            <h3>Orders by Time Slot</h3>
          </div>
          <div className="timeslot">
            <div className="timeslot__item">
              <span className="timeslot__icon timeslot__icon--lunch">☀️</span>
              <div className="timeslot__info">
                <strong>Lunch</strong>
                <span>12:00 PM - 2:00 PM</span>
              </div>
              <div className="timeslot__stats">
                <strong>{ordersByTimeSlot.lunch}</strong> Orders
                <span>{lunchPct}%</span>
              </div>
            </div>
            <div className="timeslot__item">
              <span className="timeslot__icon timeslot__icon--dinner">🌙</span>
              <div className="timeslot__info">
                <strong>Dinner</strong>
                <span>8:00 PM - 10:00 PM</span>
              </div>
              <div className="timeslot__stats">
                <strong>{ordersByTimeSlot.dinner}</strong> Orders
                <span>{dinnerPct}%</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ── Tables Row ── */}
      <div className="tables-row">

        {/* Recent Orders */}
        <div className="table-card table-card--wide">
          <div className="chart-card__header">
            <h3>Recent Orders</h3>
          </div>
          {recentOrders.length === 0 ? (
            <p className="empty-text">No orders yet</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o._id}>
                    <td>#{o._id.slice(-6).toUpperCase()}</td>
                    <td>{o.user?.name || "—"}</td>
                    <td>₹{o.totalAmount}</td>
                    <td>
                      <span className="status-badge" style={{
                        background: `${STATUS_COLORS[o.status] || "#999"}1A`,
                        color: STATUS_COLORS[o.status] || "#999",
                      }}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Top Selling Meals */}
        <div className="table-card">
          <div className="chart-card__header">
            <h3>Top Selling Meals</h3>
          </div>
          {topMeals.length === 0 ? (
            <p className="empty-text">No data yet</p>
          ) : (
            <div className="meal-list">
              {topMeals.map((m, i) => (
                <div key={i} className="meal-list__item">
                  <img src={m.image || "https://via.placeholder.com/44"} alt={m._id} />
                  <div>
                    <strong>{m._id}</strong>
                    <span>{m.count} Orders</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* New Customers */}
        <div className="table-card">
          <div className="chart-card__header">
            <h3>New Customers</h3>
          </div>
          {newCustomers.length === 0 ? (
            <p className="empty-text">No customers yet</p>
          ) : (
            <div className="customer-list">
              {newCustomers.map((c) => (
                <div key={c._id} className="customer-list__item">
                  <div className="customer-list__avatar">{c.name?.charAt(0).toUpperCase()}</div>
                  <div>
                    <strong>{c.name}</strong>
                    <span>Joined on {new Date(c.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Recent Reviews */}
      <div className="table-card" style={{ marginTop: 20 }}>
        <div className="chart-card__header">
          <h3>Recent Reviews</h3>
        </div>
        {recentReviews.length === 0 ? (
          <p className="empty-text">No reviews yet</p>
        ) : (
          <div className="review-list">
            {recentReviews.map((r) => (
              <div key={r._id} className="review-list__item">
                <div className="customer-list__avatar">{r.user?.name?.charAt(0).toUpperCase()}</div>
                <div className="review-list__body">
                  <div className="review-list__top">
                    <strong>{r.user?.name}</strong>
                    <span className="review-list__stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                  </div>
                  <p>{r.comment}</p>
                </div>
                <div className="review-list__meta">
                  <span>{r.menuItem?.name}</span>
                  <span>{new Date(r.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </AdminLayout>
  );
}

function StatCard({ icon, iconBg, label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-card__icon" style={{ background: iconBg }}>{icon}</div>
      <div>
        <div className="stat-card__label">{label}</div>
        <div className="stat-card__value">{value}</div>
      </div>
    </div>
  );
}
