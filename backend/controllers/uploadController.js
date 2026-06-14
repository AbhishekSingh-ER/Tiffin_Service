// @route  POST /api/upload
// @desc   Upload a single image → saved to backend/uploads/
const uploadImage = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    // Build the full URL for the uploaded image
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    res.status(201).json({
      message : "Image uploaded successfully",
      filename: req.file.filename,
      imageUrl,  // e.g. http://localhost:5000/uploads/image-1718123456789.jpg
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadImage };
