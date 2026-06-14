import { useAuth } from "../../../context/AuthContext";
import { Navigate } from "react-router-dom";
import AdminSidebar from "../AdminSidebar/AdminSidebar";
import AdminTopbar from "../AdminTopbar/AdminTopbar";
import "./AdminLayout.css";

export default function AdminLayout({ title, children }) {
  const { user, loading } = useAuth();

  // Wait until auth state is known
  if (loading) return null;

  // Redirect non-admins to homepage
  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="admin-layout">
      <AdminSidebar user={user} />
      <div className="admin-layout__main">
        <AdminTopbar title={title} />
        <div className="admin-layout__content">
          {children}
        </div>
      </div>
    </div>
  );
}
