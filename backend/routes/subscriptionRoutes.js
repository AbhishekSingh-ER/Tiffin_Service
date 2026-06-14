const express = require("express");
const router  = express.Router();
const {
  createSubscription,
  getMySubscription,
  getSubscriptionHistory,
  cancelSubscription,
} = require("../controllers/subscriptionController");
const { protect } = require("../middleware/authMiddleware");

router.post("/",              protect, createSubscription);
router.get("/my",             protect, getMySubscription);
router.get("/history",        protect, getSubscriptionHistory);
router.put("/:id/cancel",     protect, cancelSubscription);

module.exports = router;
