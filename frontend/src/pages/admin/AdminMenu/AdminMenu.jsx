import { useState, useEffect } from "react";
import {
  getAllMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../../../services/api";
import AdminLayout from "../../../components/admin/AdminLayout/AdminLayout";
import "./AdminMenu.css";

const EMPTY_FORM = {
  name: "", description: "", price: "", category: "Veg", image: null,
};

export default function AdminMenu() {
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null); // null = adding new
  const [form, setForm]           = useState(EMPTY_FORM);
  const [preview, setPreview]     = useState("");
  const [saving, setSaving]       = useState(false);
  const [formError, setFormError] = useState("");

  // Delete confirm state
  const [deletingId, setDeletingId] = useState(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await getAllMenuItems();
      setItems(res.data.items);
    } catch (err) {
      setError("Failed to load menu items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  // ── Open modal for ADD ──
  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setPreview("");
    setFormError("");
    setShowModal(true);
  };

  // ── Open modal for EDIT ──
  const openEditModal = (item) => {
    setEditingId(item._id);
    setForm({
      name       : item.name,
      description: item.description,
      price      : item.price,
      category   : item.category,
      image      : null, // only set if user picks a new file
    });
    setPreview(item.image);
    setFormError("");
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files[0]) {
      setForm({ ...form, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.description || !form.price) {
      setFormError("Please fill in all required fields.");
      return;
    }

    try {
      setSaving(true);
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("description", form.description);
      fd.append("price", form.price);
      fd.append("category", form.category);
      if (form.image) fd.append("image", form.image);

      if (editingId) {
        await updateMenuItem(editingId, fd);
      } else {
        await createMenuItem(fd);
      }

      setShowModal(false);
      fetchItems();
    } catch (err) {
      setFormError(err.response?.data?.message || "Failed to save item.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      await deleteMenuItem(id);
      setItems((prev) => prev.filter((i) => i._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete item.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminLayout title="Menu Management">

      {/* Header */}
      <div className="menu-admin-header">
        <p>Manage all your meals — add, edit, or remove items from the menu.</p>
        <button className="menu-admin-add-btn" onClick={openAddModal}>
          ➕ Add New Meal
        </button>
      </div>

      {/* Loading / Error */}
      {loading && (
        <div className="admin-loading">
          <div className="admin-spinner" />
          <p>Loading menu items...</p>
        </div>
      )}
      {error && <div className="admin-error">⚠️ {error}</div>}

      {/* Grid of meals */}
      {!loading && !error && (
        items.length === 0 ? (
          <div className="table-card"><p className="empty-text">No meals added yet.</p></div>
        ) : (
          <div className="menu-admin-grid">
            {items.map((item) => (
              <div key={item._id} className="menu-admin-card">
                <div className="menu-admin-card__image">
                  <img src={item.image} alt={item.name} />
                  <span
                    className="menu-admin-card__tag"
                    style={{ background: item.tag === "VEG" ? "#4caf50" : "#e53935" }}
                  >
                    {item.tag}
                  </span>
                </div>
                <div className="menu-admin-card__body">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="menu-admin-card__footer">
                    <span className="menu-admin-card__price">₹{item.price}</span>
                    <div className="menu-admin-card__actions">
                      <button className="icon-btn icon-btn--edit" onClick={() => openEditModal(item)}>✏️</button>
                      <button
                        className="icon-btn icon-btn--delete"
                        onClick={() => handleDelete(item._id)}
                        disabled={deletingId === item._id}
                      >
                        {deletingId === item._id ? "..." : "🗑️"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* ── Add/Edit Modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{editingId ? "Edit Meal" : "Add New Meal"}</h2>

            {formError && <div className="admin-error">⚠️ {formError}</div>}

            <form onSubmit={handleSubmit} className="modal-form">

              <div className="modal-field">
                <label>Meal Name *</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Aloo Gobi" />
              </div>

              <div className="modal-field">
                <label>Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={3}
                  placeholder="Short description of the meal" />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>Price (₹) *</label>
                  <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="120" />
                </div>
                <div className="modal-field">
                  <label>Category *</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                  </select>
                </div>
              </div>

              <div className="modal-field">
                <label>Image {editingId ? "(leave empty to keep current)" : "*"}</label>
                <input name="image" type="file" accept="image/*" onChange={handleChange} />
                {preview && <img src={preview} alt="preview" className="modal-preview" />}
              </div>

              <div className="modal-actions">
                <button type="button" className="modal-btn modal-btn--cancel" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="modal-btn modal-btn--save" disabled={saving}>
                  {saving ? "Saving..." : editingId ? "Update Meal" : "Add Meal"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </AdminLayout>
  );
}
