const User = require("../models/User");
const bcrypt = require("bcryptjs");


// Get Profile
exports.getProfile = async (req, res) => {
  try {

    const user = await User.findById(req.user.id).select("-password");

    res.json(user);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


// Update Profile
exports.updateProfile = async (req, res) => {
  try {

    const { name } = req.body;

    const user = await User.findById(req.user.id);

    user.name = name;

    await user.save();

    res.json({ message: "Profile updated" });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


// Change Password
exports.changePassword = async (req, res) => {
  try {

    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    res.json({ message: "Password updated" });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};