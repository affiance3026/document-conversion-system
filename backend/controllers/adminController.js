const User = require("../models/User");


// Get All Users
exports.getAllUsers = async (req, res) => {
  try {

    const users = await User.find({
      role: "user"
    }).select("-password");

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


// Activate / Deactivate User
exports.toggleUserStatus = async (req, res) => {
  try {

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isActive = !user.isActive;

    await user.save();

    res.json({
      message: "User status updated",
      isActive: user.isActive
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};