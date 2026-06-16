import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { assets } from "../../assets/assets";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import Logo from "../../assets/Logo.png";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Menu", path: "/menu" },
  { label: "Weekly Menu", path: "/weekly-menu" },
  { label: "Plans", path: "/plans" },
  { label: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMobileMenuOpen(false);
  };

  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <Link to="/" className="navbar__logo" onClick={handleNavLinkClick}>
        <img src={Logo} alt="Tiffin Service" className="navbar__logo-img" />
        <div className="navbar__logo-text">
          <div className="navbar__logo-title">
            <span className="navbar__logo-orange">Tiffin</span> Service
          </div>
          <div className="navbar__logo-tagline">Homemade. Healthy. Hygienic.</div>
        </div>
      </Link>

      {/* Desktop Nav Links */}
      <ul className="navbar__links">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <Link
              to={link.path}
              className={`navbar__link ${
                location.pathname === link.path ? "navbar__link--active" : ""
              }`}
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

        {/* Desktop User Info / Auth Buttons */}
        <div className="navbar__desktop-actions">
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
              {user.role === "admin" && (
                <button
                  className="navbar__btn navbar__btn--admin"
                  onClick={() => {
                    navigate("/admin");
                    handleNavLinkClick();
                  }}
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
              <Link to="/login" onClick={handleNavLinkClick}>
                <button className="navbar__btn navbar__btn--outline">Login</button>
              </Link>
              <Link to="/register" onClick={handleNavLinkClick}>
                <button className="navbar__btn navbar__btn--primary">Sign Up</button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button
          className={`navbar__hamburger ${isMobileMenuOpen ? "navbar__hamburger--active" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`navbar__mobile-overlay ${isMobileMenuOpen ? "navbar__mobile-overlay--open" : ""}`}
        onClick={toggleMobileMenu}
      />

      {/* Mobile Menu */}
      <div
        className={`navbar__mobile-menu ${isMobileMenuOpen ? "navbar__mobile-menu--open" : ""}`}
      >
        <div className="navbar__mobile-header">
          <span className="navbar__mobile-title">Menu</span>
          <button
            className="navbar__mobile-close"
            onClick={toggleMobileMenu}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <ul className="navbar__mobile-links">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                to={link.path}
                className={`navbar__mobile-link ${
                  location.pathname === link.path ? "navbar__mobile-link--active" : ""
                }`}
                onClick={handleNavLinkClick}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="navbar__mobile-link-indicator" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar__mobile-divider"></div>

        {/* Mobile Auth Section */}
        {user ? (
          <div className="navbar__mobile-user">
            <div className="navbar__mobile-user-info">
              <div
                className="navbar__mobile-avatar"
                onClick={() => {
                  navigate("/profile");
                  handleNavLinkClick();
                }}
              >
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="navbar__mobile-username">{user.name}</div>
                <div className="navbar__mobile-userrole">{user.role}</div>
              </div>
            </div>
            {user.role === "admin" && (
              <button
                className="navbar__mobile-btn navbar__mobile-btn--admin"
                onClick={() => {
                  navigate("/admin");
                  handleNavLinkClick();
                }}
              >
                🛠️ Admin Panel
              </button>
            )}
            <button
              className="navbar__mobile-btn navbar__mobile-btn--logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="navbar__mobile-auth">
            <Link to="/login" onClick={handleNavLinkClick}>
              <button className="navbar__mobile-btn navbar__mobile-btn--outline">
                Login
              </button>
            </Link>
            <Link to="/register" onClick={handleNavLinkClick}>
              <button className="navbar__mobile-btn navbar__mobile-btn--primary">
                Sign Up
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}