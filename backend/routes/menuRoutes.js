const express = require("express");
const router  = express.Router();
const upload  = require("../middleware/uploadMiddleware");
const {
  getAllMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} = require("../controllers/menuController");
const { protect } = require("../middleware/authMiddleware");

// Public routes
router.get("/",       getAllMenuItems);
router.get("/:id",    getMenuItemById);

// Protected routes — support image upload via form-data
router.post("/",      protect, upload.single("image"), createMenuItem);
router.put("/:id",    protect, upload.single("image"), updateMenuItem);
router.delete("/:id", protect,                         deleteMenuItem);

module.exports = router;
