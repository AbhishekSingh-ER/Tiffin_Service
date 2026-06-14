const Order        = require("../models/Order");
const User         = require("../models/User");
const Subscription = require("../models/Subscription");
const MenuItem     = require("../models/MenuItem");
const Review       = require("../models/Review");

// @route  GET /api/admin/dashboard
const getDashboardStats = async (req, res) => {
  try {
    // ── Basic counts ──
    const totalOrders        = await Order.countDocuments();
    const totalCustomers      = await User.countDocuments({ role: "user" });
    const activeSubscriptions = await Subscription.countDocuments({ status: "Active" });

    // ── Total revenue ──
    const revenueAgg = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ]);
    const totalRevenue = revenueAgg[0]?.total || 0;

    // ── Orders by status (for donut chart) ──
    const statusAgg = await Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const ordersByStatus = {};
    statusAgg.forEach((s) => { ordersByStatus[s._id] = s.count; });

    // ── Revenue overview — last 7 days ──
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const revenueByDayAgg = await Order.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id  : { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          total: { $sum: "$totalAmount" },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Build full 7-day array (fill missing days with 0)
    const revenueOverview = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key   = d.toISOString().split("T")[0];
      const found = revenueByDayAgg.find((r) => r._id === key);
      revenueOverview.push({
        date  : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
        amount: found ? found.total : 0,
      });
    }

    // ── Orders by time slot (Lunch 12-2pm vs Dinner 8-10pm) — based on createdAt hour ──
    const allOrders = await Order.find({}, "createdAt");
    let lunchCount = 0, dinnerCount = 0;
    allOrders.forEach((o) => {
      const hour = new Date(o.createdAt).getHours();
      if (hour >= 6 && hour < 15) lunchCount++;
      else dinnerCount++;
    });

    // ── Recent orders (latest 5) ──
    const recentOrders = await Order.find()
      .populate("user", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    // ── Top selling meals — aggregate from order items ──
    const topMealsAgg = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id  : "$items.name",
          image: { $first: "$items.image" },
          count: { $sum: "$items.quantity" },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    // ── New customers (latest 5) ──
    const newCustomers = await User.find({ role: "user" })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name createdAt");

    // ── Recent reviews ──
    const recentReviews = await Review.find()
      .populate("user", "name")
      .populate("menuItem", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      stats: {
        totalOrders,
        totalCustomers,
        activeSubscriptions,
        totalRevenue,
      },
      ordersByStatus,
      revenueOverview,
      ordersByTimeSlot: {
        lunch : lunchCount,
        dinner: dinnerCount,
      },
      recentOrders,
      topMeals: topMealsAgg,
      newCustomers,
      recentReviews,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/admin/orders — all orders (with filters)
const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};

    const orders = await Order.find(filter)
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/admin/orders/:id/status — update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["Pending", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/admin/customers — all customers
const getAllCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "user" })
      .select("-password")
      .sort({ createdAt: -1 });
    res.json({ customers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @route  GET /api/admin/subscriptions
const getAllSubscriptions = async (req, res) => {
  try {
    const Subscription = require("../models/Subscription");
    const { status } = req.query;
    const filter = status ? { status } : {};

    const subscriptions = await Subscription.find(filter)
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    res.json({ subscriptions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/admin/subscriptions/:id/status
const updateSubscriptionStatus = async (req, res) => {
  try {
    const Subscription = require("../models/Subscription");
    const { status } = req.body;
    const validStatuses = ["Active", "Paused", "Cancelled", "Expired"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const sub = await Subscription.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!sub) return res.status(404).json({ message: "Subscription not found" });
    res.json({ message: "Subscription status updated", subscription: sub });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats,
  getAllOrders,
  updateOrderStatus,
  getAllCustomers,
  getAllSubscriptions,
  updateSubscriptionStatus,
};
