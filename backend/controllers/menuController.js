const MenuItem = require("../models/MenuItem");

// @route  GET /api/menu
const getAllMenuItems = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category, isAvailable: true } : { isAvailable: true };
    const items  = await MenuItem.find(filter).sort({ createdAt: -1 });
    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/menu/:id
const getMenuItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Menu item not found" });
    res.json({ item });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  POST /api/menu — supports both JSON and form-data + image
const createMenuItem = async (req, res) => {
  try {
    // Works with both form-data AND JSON body
    const name        = req.body.name;
    const description = req.body.description;
    const price       = req.body.price;
    const category    = req.body.category;

    // Validate required fields
    if (!name || !description || !price || !category) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // Category must be exactly "Veg" or "Non-Veg"
    const cleanCategory = category === "veg" || category === "Veg" ? "Veg" : "Non-Veg";

    // Build image URL if file was uploaded
    let imageUrl = "";
    if (req.file) {
      imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    } else if (req.body.image) {
      imageUrl = req.body.image;
    }

    const item = await MenuItem.create({
      name,
      description,
      price      : Number(price),
      category   : cleanCategory,
      tag        : cleanCategory === "Veg" ? "VEG" : "NON-VEG",
      image      : imageUrl,
      isAvailable: true,
    });

    res.status(201).json({ message: "Menu item created successfully", item });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/menu/:id
const updateMenuItem = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Update image if new file uploaded
    if (req.file) {
      updateData.image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    // Fix category case
    if (updateData.category) {
      updateData.category = updateData.category === "veg" || updateData.category === "Veg" ? "Veg" : "Non-Veg";
      updateData.tag      = updateData.category === "Veg" ? "VEG" : "NON-VEG";
    }

    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!item) return res.status(404).json({ message: "Menu item not found" });
    res.json({ message: "Menu item updated", item });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  DELETE /api/menu/:id
const deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Menu item not found" });
    res.json({ message: "Menu item deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};
