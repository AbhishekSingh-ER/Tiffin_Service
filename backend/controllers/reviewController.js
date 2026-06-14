const Review   = require("../models/Review");
const MenuItem = require("../models/MenuItem");

// @route  POST /api/reviews — add review
const addReview = async (req, res) => {
  try {
    const { menuItemId, rating, comment } = req.body;

    if (!menuItemId || !rating) {
      return res.status(400).json({ message: "Menu item and rating are required" });
    }

    // Check menu item exists
    const item = await MenuItem.findById(menuItemId);
    if (!item) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    // Check if user already reviewed this item
    const existing = await Review.findOne({
      user    : req.user._id,
      menuItem: menuItemId,
    });

    if (existing) {
      return res.status(400).json({ message: "You already reviewed this item" });
    }

    const review = await Review.create({
      user    : req.user._id,
      menuItem: menuItemId,
      rating,
      comment,
    });

    // Populate user name for response
    await review.populate("user", "name");

    res.status(201).json({ message: "Review added", review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/reviews/:menuItemId — get reviews for a menu item
const getReviewsByMenuItem = async (req, res) => {
  try {
    const reviews = await Review.find({ menuItem: req.params.menuItemId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    // Calculate average rating
    const avgRating = reviews.length
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

    res.json({
      reviews,
      avgRating: avgRating.toFixed(1),
      totalReviews: reviews.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  DELETE /api/reviews/:id — delete review
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await review.deleteOne();
    res.json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addReview, getReviewsByMenuItem, deleteReview };
