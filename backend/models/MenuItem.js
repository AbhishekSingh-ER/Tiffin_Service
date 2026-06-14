const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type    : String,
      required: [true, "Name is required"],
      trim    : true,
    },
    description: {
      type    : String,
      required: [true, "Description is required"],
      trim    : true,
    },
    price: {
      type    : Number,
      required: [true, "Price is required"],
      min     : [0, "Price cannot be negative"],
    },
    image: {
      type    : String,
      default : "",
    },
    category: {
      type    : String,
      enum    : ["Veg", "Non-Veg"],
      required: [true, "Category is required"],
    },
    tag: {
      type    : String,
      enum    : ["VEG", "NON-VEG"],
      required: true,
    },
    isAvailable: {
      type   : Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("MenuItem", menuItemSchema);
