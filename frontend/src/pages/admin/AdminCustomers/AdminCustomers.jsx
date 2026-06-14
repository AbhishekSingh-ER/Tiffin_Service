import { useState, useEffect, useMemo } from "react";
import { getAdminCustomers } from "../../../services/api";
import AdminLayout from "../../../components/admin/AdminLayout/AdminLayout";
import "./AdminCustomers.css";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState("");
  const [search, setSearch]       = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        const res = await getAdminCustomers();
        setCustomers(res.data.customers);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load customers");
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, []);

  // Filter by search (name, email, phone)
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return customers.filter(
      (c) =>
        c.name?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.phone?.includes(q)
    );
  }, [customers, search]);

  return (
    <AdminLayout title="Customers">

      {/* Header */}
      <div className="customers-header">
        <p>
          Total <strong>{customers.length}</strong> registered customer{customers.length !== 1 ? "s" : ""}
        </p>
        <div className="customers-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Loading / Error */}
      {loading && (
        <div className="admin-loading">
          <div className="admin-spinner" />
          <p>Loading customers...</p>
        </div>
      )}
      {error && <div className="admin-error">⚠️ {error}</div>}

      {/* Table */}
      {!loading && !error && (
        filtered.length === 0 ? (
          <div className="table-card"><p className="empty-text">No customers found.</p></div>
        ) : (
          <div className="table-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Joined On</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c._id}>
                    <td>
                      <div className="customer-name">
                        <div className="customer-avatar">{c.name?.charAt(0).toUpperCase()}</div>
                        <strong>{c.name}</strong>
                      </div>
                    </td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td className="address-cell">{c.address || "—"}</td>
                    <td>
                      {new Date(c.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit", month: "short", year: "numeric"
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}

    </AdminLayout>
  );
}
