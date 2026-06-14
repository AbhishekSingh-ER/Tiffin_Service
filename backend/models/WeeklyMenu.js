const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
  lunch : { type: String, required: true },
  dinner: { type: String, required: true },
});

const weeklyMenuSchema = new mongoose.Schema(
  {
    week: {
      type    : String,
      required: true,
      // e.g. "2025-W24" (year + week number)
    },
    type: {
      type    : String,
      enum    : ["Veg", "Non-Veg"],
      required: true,
    },
    monday   : { type: mealSchema, required: true },
    tuesday  : { type: mealSchema, required: true },
    wednesday: { type: mealSchema, required: true },
    thursday : { type: mealSchema, required: true },
    friday   : { type: mealSchema, required: true },
    saturday : { type: mealSchema, required: true },
    sunday   : { type: mealSchema, required: true },
  },
  { timestamps: true }
);

// One menu per week per type (Veg/Non-Veg)
weeklyMenuSchema.index({ week: 1, type: 1 }, { unique: true });

module.exports = mongoose.model("WeeklyMenu", weeklyMenuSchema);
