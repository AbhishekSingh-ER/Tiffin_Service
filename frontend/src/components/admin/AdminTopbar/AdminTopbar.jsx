import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./AdminTopbar.css";

export default function AdminTopbar({ title }) {
  const { user, logout } = useAuth();
  const navigate          = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  // Format current date range (last 7 days)
  const today = new Date();
  const weekAgo = new Date();
  weekAgo.setDate(today.getDate() - 6);
  const fmt = (d) => d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="admin-topbar">
      <h1 className="admin-topbar__title">{title}</h1>

      <div className="admin-topbar__right">
        <div className="admin-topbar__date">
          📅 {fmt(weekAgo)} - {fmt(today)}
        </div>

        <div className="admin-topbar__notif">
          🔔
          <span className="admin-topbar__notif-badge">3</span>
        </div>

        <div className="admin-topbar__user" onClick={() => setShowMenu(!showMenu)}>
          <div className="admin-topbar__avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="admin-topbar__user-name">{user?.name}</div>
            <div className="admin-topbar__user-role">Super Admin</div>
          </div>
          <span className="admin-topbar__chevron">▾</span>

          {showMenu && (
            <div className="admin-topbar__dropdown">
              <button onClick={() => navigate("/")}>🏠 Go to Website</button>
              <button onClick={handleLogout}>🚪 Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
