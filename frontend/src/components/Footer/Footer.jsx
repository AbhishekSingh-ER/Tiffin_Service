import { useState } from "react";
import { assets } from "../../assets/assets";
import Logo from "../../assets/Logo.png";
import "./Footer.css";

const QUICK_LINKS = ["Home", "Menu", "Plans", "Contact Us", "FAQs", "Blog"];

const SERVICES = [
  { icon: assets.bag_icon, title: "Lunch Service", desc: "12:00 PM - 2:00 PM" },
  { icon: assets.bag_icon, title: "Dinner Service", desc: "8:00 PM - 10:00 PM" },
  { icon: assets.basket_icon, title: "Monthly Plans", desc: "Save more with subscription" },
  { icon: assets.parcel_icon, title: "Custom Orders", desc: "Order as per your need" },
];

const FEATURES = [
  { icon: "🌿", label: "Hygienic Food" },
  { icon: "🕐", label: "On Time Delivery" },
  { icon: "🛍️", label: "No Minimum Order" },
  { icon: "❤️", label: "Cooked with Love" },
];

const PAYMENT_LOGOS = ["VISA", "MC", "UPI", "GPay", "Paytm"];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="footer">

      {/* ── Main Grid ── */}
      <div className="footer__main">

        {/* Col 1 — Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <img src={Logo} alt="Tiffin Service" className="footer__logo-img" />
            <div>
              <div className="footer__logo-title">
                <span className="footer__orange">Tiffin</span> Service
              </div>
              <div className="footer__logo-tagline">Homemade. Healthy. Hygienic.</div>
            </div>
          </div>

          <p className="footer__brand-desc">
            We provide fresh, homemade North Indian meals delivered to your
            doorstep with love and care. Healthy food for a healthy life.
          </p>

          <ul className="footer__features">
            {FEATURES.map((f) => (
              <li key={f.label} className="footer__feature-item">
                <span className="footer__feature-icon">{f.icon}</span>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="footer__divider-v" />

        {/* Col 2 — Quick Links */}
        <div className="footer__col">
          <h4 className="footer__col-title">Quick Links</h4>
          <div className="footer__col-underline" />
          <ul className="footer__links">
            {QUICK_LINKS.map((link) => (
              <li key={link}>
                <a href="#" className="footer__link">
                  <span className="footer__link-arrow">›</span> {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="footer__divider-v" />

        {/* Col 3 — Services */}
        <div className="footer__col">
          <h4 className="footer__col-title">Our Services</h4>
          <div className="footer__col-underline" />
          <ul className="footer__services">
            {SERVICES.map((s) => (
              <li key={s.title} className="footer__service-item">
                <div className="footer__service-icon-box">
                  <img src={s.icon} alt={s.title} />
                </div>
                <div>
                  <div className="footer__service-title">{s.title}</div>
                  <div className="footer__service-desc">{s.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="footer__divider-v" />

        {/* Col 4 — Contact + Newsletter */}
        <div className="footer__col">
          <h4 className="footer__col-title">Contact Us</h4>
          <div className="footer__col-underline" />
          <ul className="footer__contact">
            <li>
              <span className="footer__contact-icon">📍</span>
              <span>Hyderabad, Telangana<br />India - 500081</span>
            </li>
            <li>
              <span className="footer__contact-icon">📞</span>
              <span>+91 98765 43210</span>
            </li>
            <li>
              <span className="footer__contact-icon">✉️</span>
              <span>support@tiffinservice.com</span>
            </li>
            <li>
              <span className="footer__contact-icon">🕐</span>
              <span>Mon - Sun: 8:00 AM - 10:00 PM</span>
            </li>
          </ul>

          {/* Newsletter */}
          <h4 className="footer__col-title footer__newsletter-title">Newsletter</h4>
          <div className="footer__col-underline" />
          <p className="footer__newsletter-desc">
            Subscribe to get updates and offers on new meal plans.
          </p>
          <div className="footer__newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="footer__newsletter-input"
            />
            <button className="footer__newsletter-btn">➤</button>
          </div>
        </div>

      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer__bottom">
        <div className="footer__bottom-left">
          <p className="footer__copyright">© 2024 Tiffin Service. All Rights Reserved.</p>
          <div className="footer__bottom-links">
            {["Privacy Policy", "Terms & Conditions", "Refund Policy", "Shipping Policy"].map((l, i) => (
              <span key={l} className="footer__bottom-link-wrap">
                {i !== 0 && <span className="footer__bottom-sep">|</span>}
                <a href="#" className="footer__bottom-link">{l}</a>
              </span>
            ))}
          </div>
        </div>

        <div className="footer__payments">
          <span className="footer__payments-label">We Accept</span>
          <div className="footer__payment-logos">
            <span className="footer__payment-tag">VISA</span>
            <span className="footer__payment-tag">MC</span>
            <span className="footer__payment-tag">UPI</span>
            <span className="footer__payment-tag">GPay</span>
            <span className="footer__payment-tag">Paytm</span>
          </div>
        </div>
      </div>

      {/* ── Social Bar ── */}
      <div className="footer__social-bar">
        <span className="footer__social-label">Follow Us</span>
        <div className="footer__socials">
          <a href="#" className="footer__social footer__social--fb">f</a>
          <a href="#" className="footer__social footer__social--ig">📷</a>
          <a href="#" className="footer__social footer__social--tw">🐦</a>
          <a href="#" className="footer__social footer__social--yt">▶</a>
        </div>
      </div>

    </footer>
  );
}
