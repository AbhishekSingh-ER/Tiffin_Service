const express = require("express");
const router  = express.Router();
const {
  getDashboardStats,
  getAllOrders,
  updateOrderStatus,
  getAllCustomers,
  getAllSubscriptions,
  updateSubscriptionStatus,
} = require("../controllers/adminController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

router.use(protect, isAdmin);

router.get("/dashboard", getDashboardStats);
router.get("/orders", getAllOrders);
router.put("/orders/:id/status", updateOrderStatus);
router.get("/customers", getAllCustomers);
router.get("/subscriptions", getAllSubscriptions);
router.put("/subscriptions/:id/status",  updateSubscriptionStatus);

module.exports = router;
