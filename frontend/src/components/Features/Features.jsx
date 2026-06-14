import "./Features.css";

const FEATURES = [
  {
    icon: "🍲",
    iconBg: "#ff6b00",
    title: "Home Cooked Food",
    desc: "Made with healthy ingredients just like home food.",
  },
  {
    icon: "🥗",
    iconBg: "#4caf50",
    title: "Balanced Nutrition",
    desc: "Well balanced meals for your daily energy and health.",
  },
  {
    icon: "⏰",
    iconBg: "#ffc107",
    title: "On Time Delivery",
    desc: "We deliver your meals fresh and on time.",
  },
  {
    icon: "🛡️",
    iconBg: "#e91e63",
    title: "Hygienic & Safe",
    desc: "Prepared in clean kitchens with care and safety.",
  },
];

export default function Features() {
  return (
    <section className="features">
      {FEATURES.map((f) => (
        <div key={f.title} className="features__item">
          <div className="features__icon" style={{ background: f.iconBg }}>
            {f.icon}
          </div>
          <div>
            <h3 className="features__title">{f.title}</h3>
            <p className="features__desc">{f.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
