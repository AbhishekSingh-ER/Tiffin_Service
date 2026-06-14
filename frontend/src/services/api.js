import axios from "axios";

// ── Base URL — backend server ──
const BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ── Attach JWT token to every request automatically ──
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth APIs ──
export const registerUser  = (data) => api.post("/auth/register", data);
export const loginUser     = (data) => api.post("/auth/login",    data);
export const getProfile    = ()     => api.get("/auth/profile");
export const updateProfile = (data) => api.put("/auth/profile",   data);

// ── Menu APIs ──
export const getAllMenuItems = (category) =>
  api.get(category ? `/menu?category=${category}` : "/menu");
export const getMenuItemById = (id) => api.get(`/menu/${id}`);
export const createMenuItem  = (formData) =>
  api.post("/menu", formData, { headers: { "Content-Type": "multipart/form-data" } });
export const updateMenuItem  = (id, formData) =>
  api.put(`/menu/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
export const deleteMenuItem  = (id) => api.delete(`/menu/${id}`);

// ── Order APIs ──
export const placeOrder  = (data) => api.post("/orders",    data);
export const getMyOrders = ()     => api.get("/orders/my");

// ── Subscription APIs ──
export const createSubscription    = (data) => api.post("/subscriptions",           data);
export const getMySubscription     = ()     => api.get("/subscriptions/my");
export const getSubscriptionHistory= ()     => api.get("/subscriptions/history");
export const cancelSubscription    = (id)   => api.put(`/subscriptions/${id}/cancel`);

// ── Review APIs ──
export const addReview            = (data) => api.post("/reviews",              data);
export const getReviewsByMenuItem = (id)   => api.get(`/reviews/${id}`);

// ── Upload API ──
export const uploadImage = (formData) =>
  api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// ── Weekly Menu APIs ──
export const getTodayMenu  = ()      => api.get("/weekly-menu/today");
export const getWeeklyMenu = (week) => api.get(week ? `/weekly-menu?week=${week}` : "/weekly-menu");
export const saveWeeklyMenu = (data) => api.post("/weekly-menu", data);

// ── Admin APIs ──
export const getAdminDashboard        = ()             => api.get("/admin/dashboard");
export const getAdminOrders           = (status)       => api.get(status ? `/admin/orders?status=${status}` : "/admin/orders");
export const updateOrderStatus        = (id, status)   => api.put(`/admin/orders/${id}/status`, { status });
export const getAdminCustomers        = ()             => api.get("/admin/customers");
export const getAdminSubscriptions    = (status)       => api.get(status ? `/admin/subscriptions?status=${status}` : "/admin/subscriptions");
export const updateSubscriptionStatus = (id, status)   => api.put(`/admin/subscriptions/${id}/status`, { status });

export default api;
