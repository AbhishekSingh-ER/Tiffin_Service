const WeeklyMenu = require("../models/WeeklyMenu");

// ── Helper: get current week string e.g. "2025-W24" ──
const getCurrentWeek = () => {
  const now         = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const weekNum     = Math.ceil(((now - startOfYear) / 86400000 + startOfYear.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${String(weekNum).padStart(2, "0")}`;
};

// ── Helper: get today's day name ──
const getTodayName = () => {
  const days = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
  return days[new Date().getDay()];
};

// ── Helper: find menu for current week, OR fall back to latest saved menu ──
const findMenuWithFallback = async (type, week) => {
  // 1. Try exact match for current week
  let menu = await WeeklyMenu.findOne({ week, type });
  if (menu) return menu;

  // 2. Fallback — use the most recently added menu of this type
  menu = await WeeklyMenu.findOne({ type }).sort({ createdAt: -1 });
  return menu;
};

// @route  GET /api/weekly-menu/today
const getTodayMenu = async (req, res) => {
  try {
    const week  = getCurrentWeek();
    const today = getTodayName();

    const vegMenu    = await findMenuWithFallback("Veg",     week);
    const nonVegMenu = await findMenuWithFallback("Non-Veg", week);

    res.json({
      today,
      week,
      veg   : vegMenu    ? vegMenu[today]    : null,
      nonVeg: nonVegMenu ? nonVegMenu[today] : null,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/weekly-menu
const getWeeklyMenu = async (req, res) => {
  try {
    const week = req.query.week || getCurrentWeek();

    const vegMenu    = await findMenuWithFallback("Veg",     week);
    const nonVegMenu = await findMenuWithFallback("Non-Veg", week);

    res.json({
      week,
      veg   : vegMenu    || null,
      nonVeg: nonVegMenu || null,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  POST /api/weekly-menu
const createWeeklyMenu = async (req, res) => {
  try {
    const {
      week, type,
      monday, tuesday, wednesday,
      thursday, friday, saturday, sunday
    } = req.body;

    if (!week || !type) {
      return res.status(400).json({ message: "Week and type are required" });
    }

    const menu = await WeeklyMenu.findOneAndUpdate(
      { week, type },
      { monday, tuesday, wednesday, thursday, friday, saturday, sunday },
      { upsert: true, new: true, runValidators: true }
    );

    res.status(201).json({ message: "Weekly menu saved successfully", menu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  DELETE /api/weekly-menu/:id
const deleteWeeklyMenu = async (req, res) => {
  try {
    await WeeklyMenu.findByIdAndDelete(req.params.id);
    res.json({ message: "Weekly menu deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTodayMenu,
  getWeeklyMenu,
  createWeeklyMenu,
  deleteWeeklyMenu,
};