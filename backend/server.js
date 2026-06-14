const express   = require("express");
const cors      = require("cors");
const dotenv    = require("dotenv");
const path      = require("path");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// ── Middleware ──
app.use(cors({
  origin     : "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());

// ── Serve uploads folder ──
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ── Routes ──
app.use("/api/auth",          require("./routes/authRoutes"));
app.use("/api/orders",        require("./routes/orderRoutes"));
app.use("/api/menu",          require("./routes/menuRoutes"));
app.use("/api/subscriptions", require("./routes/subscriptionRoutes"));
app.use("/api/reviews",       require("./routes/reviewRoutes"));
app.use("/api/upload",        require("./routes/uploadRoutes"));
app.use("/api/weekly-menu",   require("./routes/weeklyMenuRoutes"));
app.use("/api/admin",         require("./routes/adminRoutes"));

// ── Health check ──
app.get("/", (req, res) => {
  res.json({ message: "✅ Tiffin Service API is running!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
