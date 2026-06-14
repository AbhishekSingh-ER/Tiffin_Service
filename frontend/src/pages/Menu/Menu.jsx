import { useState, useEffect, useMemo } from "react";
import { getAllMenuItems } from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import CategoryFilter from "../../components/CategoryFilter/CategoryFilter";
import MenuCard from "../../components/MenuCard/MenuCard";
import "./Menu.css";

export default function Menu() {
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [category, setCategory] = useState("All");
  const [search, setSearch]     = useState("");

  // ── Fetch menu items from backend on page load ──
  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const res = await getAllMenuItems();
        setItems(res.data.items);
      } catch (err) {
        setError("Failed to load menu. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  // ── Filter by category and search ──
  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchCat    = category === "All" || item.category === category;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [items, category, search]);

  return (
    <>
      <Navbar />
      <main className="menu-page">

        {/* Header */}
        <div className="menu-page__header">
          <h1 className="menu-page__title">Our Menu</h1>
          <p className="menu-page__subtitle">
            Fresh, homemade North Indian meals — made with love every day.
          </p>
        </div>

        {/* Controls */}
        <div className="menu-page__controls">
          <CategoryFilter active={category} onChange={setCategory} />
          <div className="menu-page__search">
            <span className="menu-page__search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search meals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="menu-page__loading">
            <div className="menu-page__spinner" />
            <p>Loading menu...</p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="menu-page__error">
            <p>⚠️ {error}</p>
            <button onClick={() => window.location.reload()}>Try Again</button>
          </div>
        )}

        {/* Results */}
        {!loading && !error && (
          <>
            <p className="menu-page__count">
              Showing <strong>{filtered.length}</strong> meal{filtered.length !== 1 ? "s" : ""}
            </p>

            {filtered.length > 0 ? (
              <div className="menu-page__grid">
                {filtered.map((item) => (
                  <MenuCard key={item._id} item={item} />
                ))}
              </div>
            ) : (
              <div className="menu-page__empty">
                <p>😕 No meals found for "<strong>{search}</strong>"</p>
              </div>
            )}
          </>
        )}

      </main>
      <Footer />
    </>
  );
}
