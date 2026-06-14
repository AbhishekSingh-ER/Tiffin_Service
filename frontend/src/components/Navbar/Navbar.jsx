import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import Logo from "../../assets/Logo.png";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home",        path: "/"            },
  { label: "Menu",        path: "/menu"        },
  { label: "Weekly Menu", path: "/weekly-menu" },
  { label: "Plans",       path: "/plans"       },
  { label: "Contact Us",  path: "/contact"     },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount }    = useCart();
  const navigate         = useNavigate();
  const location         = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/" className="navbar__logo">
        <img src={Logo} alt="Tiffin Service" className="navbar__logo-img" />
        <div className="navbar__logo-text">
          <div className="navbar__logo-title">
            <span className="navbar__logo-orange">Tiffin</span> Service
          </div>
          <div className="navbar__logo-tagline">Homemade. Healthy. Hygienic.</div>
        </div>
      </Link>

      {/* Nav Links */}
      <ul className="navbar__links">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <Link
              to={link.path}
              className={`navbar__link ${location.pathname === link.path ? "navbar__link--active" : ""}`}
            >
              {link.label}
              {location.pathname === link.path && (
                <span className="navbar__link-underline" />
              )}
            </Link>
          </li>
        ))}
      </ul>

      {/* Right Side */}
      <div className="navbar__right">

        {/* Cart icon with real count */}
        <div className="navbar__cart" onClick={() => navigate("/cart")}>
          <img src={assets.basket_icon} alt="Cart" className="navbar__cart-icon" />
          {cartCount > 0 && (
            <span className="navbar__cart-badge">{cartCount}</span>
          )}
        </div>

        {/* Show user info if logged in OR Login/SignUp buttons */}
        {user ? (
          <div className="navbar__user">
            <div
              className="navbar__user-avatar"
              onClick={() => navigate("/profile")}
              title="View Profile"
            >
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="navbar__user-info">
              <span
                className="navbar__username"
                onClick={() => navigate("/profile")}
              >
                {user.name?.split(" ")[0]}
              </span>
              <span className="navbar__user-role">{user.role}</span>
            </div>
            {/* Admin Panel button — only visible to admins */}
            {user.role === "admin" && (
              <button
                className="navbar__btn navbar__btn--admin"
                onClick={() => navigate("/admin")}
              >
                🛠️ Admin Panel
              </button>
            )}
            <button
              className="navbar__btn navbar__btn--outline"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link to="/login">
              <button className="navbar__btn navbar__btn--outline">Login</button>
            </Link>
            <Link to="/register">
              <button className="navbar__btn navbar__btn--primary">Sign Up</button>
            </Link>
          </>
        )}

      </div>
    </nav>
  );
}
