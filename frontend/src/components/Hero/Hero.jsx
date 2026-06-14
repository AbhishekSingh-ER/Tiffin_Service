import { Link } from 'react-router-dom';
import { assets } from "../../assets/assets";
import heroBg from "../../assets/hero_bg.png";
import "./Hero.css";

export default function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark overlay so text is readable */}
      <div className="hero__overlay" />

      {/* Left: Text Content */}
      <div className="hero__content">
        <p className="hero__tagline">🍽️ Fresh • Healthy • Homemade</p>

        <h1 className="hero__heading">
          Healthy Homemade <br />
          Meals Delivered <br />
          <span className="hero__heading-orange">To Your Doorstep</span>
        </h1>

        <p className="hero__subtext">
          Enjoy delicious, hygienic and balanced meals <br />
          made with love and delivered on time.
        </p>

        <div className="hero__buttons">
          <Link to="/plans" className="hero__btn hero__btn--primary">
            View Meal Plans
          </Link>
          <Link to="/menu" className="hero__btn hero__btn--outline">
            ▶ View Menu
          </Link>
        </div>

        <div className="hero__badges">
          <div className="hero__badge">
            <span className="hero__badge-icon">🛡️</span>
            <span>Hygienic Food</span>
          </div>
          <span className="hero__divider">|</span>
          <div className="hero__badge">
            <span className="hero__badge-icon">🕐</span>
            <span>On Time Delivery</span>
          </div>
          <span className="hero__divider">|</span>
          <div className="hero__badge">
            <span className="hero__badge-icon">✅</span>
            <span>No Minimum Order</span>
          </div>
        </div>
      </div>
    </section>
  );
}
