const Subscription = require("../models/Subscription");

// Plan prices
const PLAN_PRICES = {
  "Lunch Only"     : 1800,
  "Dinner Only"    : 1800,
  "Lunch + Dinner" : 3000,
  "Premium"        : 3800,
};

// @route  POST /api/subscriptions — create subscription
const createSubscription = async (req, res) => {
  try {
    const { plan, mealType, deliveryAddress } = req.body;

    if (!plan || !mealType || !deliveryAddress) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // Check if user already has active subscription
    const existing = await Subscription.findOne({
      user  : req.user._id,
      status: "Active",
    });

    if (existing) {
      return res.status(400).json({
        message: "You already have an active subscription",
      });
    }

    // Calculate dates — 30 days from today
    const startDate = new Date();
    const endDate   = new Date();
    endDate.setDate(endDate.getDate() + 30);

    const subscription = await Subscription.create({
      user           : req.user._id,
      plan,
      mealType,
      startDate,
      endDate,
      totalAmount    : PLAN_PRICES[plan] || 1800,
      deliveryAddress,
    });

    res.status(201).json({
      message: "Subscription created successfully",
      subscription,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/subscriptions/my — get my subscription
const getMySubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      user  : req.user._id,
      status: "Active",
    });
    res.json({ subscription });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/subscriptions/history — get all my subscriptions
const getSubscriptionHistory = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.json({ subscriptions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/subscriptions/:id/cancel — cancel subscription
const cancelSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    if (subscription.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    subscription.status = "Cancelled";
    await subscription.save();

    res.json({ message: "Subscription cancelled", subscription });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSubscription,
  getMySubscription,
  getSubscriptionHistory,
  cancelSubscription,
};
