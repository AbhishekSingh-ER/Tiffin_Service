const express  = require("express");
const router   = express.Router();
const upload   = require("../middleware/uploadMiddleware");
const { uploadImage } = require("../controllers/uploadController");
const { protect }     = require("../middleware/authMiddleware");

// POST /api/upload — upload single image (protected)
router.post("/", protect, upload.single("image"), uploadImage);

module.exports = router;
