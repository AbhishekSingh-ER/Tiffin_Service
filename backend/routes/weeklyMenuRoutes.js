const express = require("express");
const router  = express.Router();
const {
  getTodayMenu,
  getWeeklyMenu,
  createWeeklyMenu,
  deleteWeeklyMenu,
} = require("../controllers/weeklyMenuController");
const { protect } = require("../middleware/authMiddleware");

router.get("/today",  getTodayMenu);          // public
router.get("/",       getWeeklyMenu);         // public
router.post("/",      protect, createWeeklyMenu);  // admin
router.delete("/:id", protect, deleteWeeklyMenu);  // admin

module.exports = router;
