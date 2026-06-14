import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { updateProfile } from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Profile.css";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();

  const [form, setForm]     = useState({
    name: "", email: "", phone: "", address: "",
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved]     = useState(false);
  const [error, setError]     = useState("");

  // ── Load user data into form ──
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    setForm({
      name   : user.name    || "",
      email  : user.email   || "",
      phone  : user.phone   || "",
      address: user.address || "",
    });
  }, [user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
    setError("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await updateProfile({
        name   : form.name,
        phone  : form.phone,
        address: form.address,
      });
      setSaved(true);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <Navbar />
      <main className="profile-page">
        <div className="profile-layout">

          {/* Sidebar */}
          <div className="profile-sidebar">
            <div className="profile-avatar">
              <div className="profile-avatar__circle">
                {form.name?.charAt(0).toUpperCase()}
              </div>
              <h2 className="profile-avatar__name">{form.name}</h2>
              <p className="profile-avatar__email">{form.email}</p>
            </div>

            <nav className="profile-nav">
              <a href="/my-orders" className="profile-nav__item">
                📦 My Orders
              </a>
              <a href="#" className="profile-nav__item profile-nav__item--active">
                👤 My Profile
              </a>
              <button
                className="profile-nav__item profile-nav__item--logout"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>
            </nav>
          </div>

          {/* Form Card */}
          <div className="profile-form-card">
            <div className="profile-form-card__header">
              <h2>Personal Information</h2>
              {!editing && (
                <button
                  className="profile-edit-btn"
                  onClick={() => setEditing(true)}
                >
                  ✏️ Edit Profile
                </button>
              )}
            </div>

            {saved && (
              <div className="profile-success">
                ✅ Profile updated successfully!
              </div>
            )}

            {error && (
              <div className="profile-error">⚠️ {error}</div>
            )}

            <form className="profile-form" onSubmit={handleSave}>
              <div className="profile-row">
                <div className="profile-field">
                  <label>Full Name</label>
                  <input name="name" value={form.name}
                    onChange={handleChange} disabled={!editing} />
                </div>
                <div className="profile-field">
                  <label>Phone Number</label>
                  <input name="phone" value={form.phone}
                    onChange={handleChange} disabled={!editing} />
                </div>
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input name="email" type="email" value={form.email}
                  disabled={true} /* email cannot be changed */ />
              </div>

              <div className="profile-field">
                <label>Delivery Address</label>
                <input name="address" value={form.address}
                  placeholder="Enter your address"
                  onChange={handleChange} disabled={!editing} />
              </div>

              {editing && (
                <div className="profile-form__actions">
                  <button
                    type="submit"
                    className="profile-save-btn"
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                  <button
                    type="button"
                    className="profile-cancel-btn"
                    onClick={() => { setEditing(false); setError(""); }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
