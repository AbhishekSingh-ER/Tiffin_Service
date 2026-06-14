const Order = require("../models/Order");

// @route POST /api/orders (protected)
const placeOrder = async (req, res) => {
  try {
    const { items, address, totalAmount, deliveryFee, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    if (!address?.fullName || !address?.phone || !address?.street) {
      return res.status(400).json({ message: "Please provide delivery address" });
    }

    const order = await Order.create({
      user         : req.user._id,
      items,
      address,
      totalAmount,
      deliveryFee  : deliveryFee || 30,
      paymentMethod: paymentMethod || "COD",
    });

    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/orders/my (protected)
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/orders/:id (protected)
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }
    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { placeOrder, getMyOrders, getOrderById };
