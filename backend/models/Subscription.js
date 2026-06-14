const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
  {
    user: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : "User",
      required: true,
    },
    plan: {
      type    : String,
      enum    : ["Lunch Only", "Dinner Only", "Lunch + Dinner", "Premium"],
      required: [true, "Plan is required"],
    },
    mealType: {
      type    : String,
      enum    : ["Veg", "Non-Veg"],
      required: [true, "Meal type is required"],
    },
    startDate: {
      type    : Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type    : Date,
      required: [true, "End date is required"],
    },
    totalAmount: {
      type    : Number,
      required: [true, "Total amount is required"],
    },
    status: {
      type   : String,
      enum   : ["Active", "Paused", "Cancelled", "Expired"],
      default: "Active",
    },
    deliveryAddress: {
      fullName: { type: String, required: true },
      phone   : { type: String, required: true },
      street  : { type: String, required: true },
      city    : { type: String, required: true },
      pincode : { type: String, required: true },
      landmark: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Subscription", subscriptionSchema);
