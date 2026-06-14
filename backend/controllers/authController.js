const jwt  = require("jsonwebtoken");
const User = require("../models/User");

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

// @route POST /api/auth/register
const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Validate fields
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Create new user
    const user = new User({ name, email, phone, password });
    await user.save();

    return res.status(201).json({
      message: "Registration successful",
      token  : generateToken(user._id),
      user   : {
        _id  : user._id,
        name : user.name,
        email: user.email,
        phone: user.phone,
        role : user.role,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ message: error.message });
  }
};

// @route POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please enter email and password" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    return res.json({
      message: "Login successful",
      token  : generateToken(user._id),
      user   : {
        _id    : user._id,
        name   : user.name,
        email  : user.email,
        phone  : user.phone,
        address: user.address,
        role   : user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: error.message });
  }
};

// @route GET /api/auth/profile (protected)
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/auth/profile (protected)
const updateProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findById(req.user._id);

    if (name)    user.name    = name;
    if (phone)   user.phone   = phone;
    if (address) user.address = address;

    await user.save();

    return res.json({
      message: "Profile updated",
      user   : {
        _id    : user._id,
        name   : user.name,
        email  : user.email,
        phone  : user.phone,
        address: user.address,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, getProfile, updateProfile };
