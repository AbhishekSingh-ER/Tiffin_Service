import { Link, useLocation } from "react-router-dom";
import Logo from "../../../assets/Logo.png";
import "./AdminSidebar.css";

const MENU_ITEMS = [
  { icon: "🏠", label: "Dashboard",          path: "/admin"            },
  { icon: "📋", label: "Orders",             path: "/admin/orders"     },
  { icon: "🔄", label: "Subscriptions",      path: "/admin/subscriptions" },
  { icon: "👥", label: "Customers",          path: "/admin/customers"  },
  { icon: "🍱", label: "Menu Management",    path: "/admin/menu"       },
  { icon: "📂", label: "Categories",         path: "/admin/categories" },
  { icon: "🚚", label: "Delivery Management",path: "/admin/delivery"   },
  { icon: "💳", label: "Payments",           path: "/admin/payments"   },
  { icon: "👛", label: "Wallet Transactions",path: "/admin/wallet"     },
  { icon: "⭐", label: "Reviews & Ratings",   path: "/admin/reviews"    },
  { icon: "🏷️", label: "Coupons & Offers",   path: "/admin/coupons"    },
  { icon: "📊", label: "Reports & Analytics",path: "/admin/reports"    },
  { icon: "⚙️", label: "Settings",           path: "/admin/settings"   },
  { icon: "🆘", label: "Support & Complaints",path: "/admin/support"   },
  { icon: "🛡️", label: "Admins",            path: "/admin/admins"     },
];

export default function AdminSidebar({ user }) {
  const location = useLocation();

  return (
    <aside className="admin-sidebar">

      {/* Logo */}
      <div className="admin-sidebar__logo">
        <img src={Logo} alt="Tiffin" className="admin-sidebar__logo-img" />
        <div>
          <div className="admin-sidebar__logo-title">
            <span className="admin-sidebar__logo-orange">Tiffin</span> Services
          </div>
          <div className="admin-sidebar__logo-sub">Admin Panel</div>
        </div>
      </div>

      {/* Menu */}
      <nav className="admin-sidebar__nav">
        {MENU_ITEMS.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`admin-sidebar__item ${location.pathname === item.path ? "admin-sidebar__item--active" : ""}`}
          >
            <span className="admin-sidebar__icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Bottom user info */}
      <div className="admin-sidebar__user">
        <div className="admin-sidebar__avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="admin-sidebar__user-name">{user?.name}</div>
          <div className="admin-sidebar__user-role">Super Admin</div>
        </div>
      </div>

    </aside>
  );
}
