
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  demoLogin,
} = require("../controllers/authController");

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Demo Login
router.post("/demo", demoLogin);

module.exports = router;
