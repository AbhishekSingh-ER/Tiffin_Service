import "./CategoryFilter.css";

const CATEGORIES = ["All", "Veg", "Non-Veg"];

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="category-filter">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          className={`category-filter__btn ${active === cat ? "category-filter__btn--active" : ""}`}
          onClick={() => onChange(cat)}
        >
          <span className="category-filter__dot"
            style={{
              background: cat === "Veg" ? "#4caf50" : cat === "Non-Veg" ? "#e53935" : "#ff6b00"
            }}
          />
          {cat}
        </button>
      ))}
    </div>
  );
}
