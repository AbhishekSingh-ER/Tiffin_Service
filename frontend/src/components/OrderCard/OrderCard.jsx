import "./OrderCard.css";

const STATUS_COLORS = {
  "Pending"    : { bg: "#fff8e1", color: "#f59e0b" },
  "Preparing"  : { bg: "#fff3e0", color: "#ff6b00" },
  "Out for Delivery": { bg: "#e3f2fd", color: "#1976d2" },
  "Delivered"  : { bg: "#e8f5e9", color: "#4caf50" },
  "Cancelled"  : { bg: "#ffebee", color: "#e53935" },
};

export default function OrderCard({ order }) {
  const style = STATUS_COLORS[order.status] || STATUS_COLORS["Pending"];

  return (
    <div className="order-card">
      {/* Header */}
      <div className="order-card__header">
        <div>
          <span className="order-card__id">Order #{order._id?.slice(-6).toUpperCase() || "------"}</span>
          <span className="order-card__date">{order.date || "12 Jun 2025"}</span>
        </div>
        <span
          className="order-card__status"
          style={{ background: style.bg, color: style.color }}
        >
          {order.status}
        </span>
      </div>

      {/* Items list */}
      <div className="order-card__items">
        {order.items?.map((item, i) => (
          <div key={i} className="order-card__item">
            <img src={item.image} alt={item.name} className="order-card__item-img" />
            <span className="order-card__item-name">{item.name}</span>
            <span className="order-card__item-qty">x{item.quantity}</span>
            <span className="order-card__item-price">₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="order-card__footer">
        <div className="order-card__address">
          📍 {order.address || "Hyderabad, Telangana"}
        </div>
        <div className="order-card__total">
          Total: <strong>₹{order.totalAmount || 0}</strong>
        </div>
      </div>
    </div>
  );
}
