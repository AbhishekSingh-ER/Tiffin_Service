const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  name    : { type: String, required: true },
  price   : { type: Number, required: true },
  quantity: { type: Number, required: true },
  image   : { type: String, default: "" },
});

const orderSchema = new mongoose.Schema(
  {
    user: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : "User",
      required: true,
    },
    items  : [orderItemSchema],
    address: {
      fullName: { type: String, required: true },
      phone   : { type: String, required: true },
      street  : { type: String, required: true },
      city    : { type: String, required: true },
      pincode : { type: String, required: true },
      landmark: { type: String, default: "" },
    },
    totalAmount  : { type: Number, required: true },
    deliveryFee  : { type: Number, default: 30 },
    paymentMethod: { type: String, enum: ["COD", "Razorpay"], default: "COD" },
    paymentStatus: { type: String, enum: ["Pending", "Paid"],    default: "Pending" },
    status: {
      type   : String,
      enum   : ["Pending", "Preparing", "Out for Delivery", "Delivered", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
