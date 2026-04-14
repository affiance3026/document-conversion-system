const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  getAllUsers,
  toggleUserStatus,
} = require("../controllers/adminController");

router.get("/users", auth, admin, getAllUsers);

router.put("/toggle/:id", auth, admin, toggleUserStatus);

module.exports = router;