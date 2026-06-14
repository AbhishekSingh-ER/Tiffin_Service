const express = require("express");
const router  = express.Router();
const {
  addReview,
  getReviewsByMenuItem,
  deleteReview,
} = require("../controllers/reviewController");
const { protect } = require("../middleware/authMiddleware");

router.post("/",                protect, addReview);
router.get("/:menuItemId",      getReviewsByMenuItem);   // public
router.delete("/:id",           protect, deleteReview);

module.exports = router;
