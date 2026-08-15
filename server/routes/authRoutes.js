const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/auth");

// ================= PUBLIC ROUTES =================

router.post(
  "/signup",
  authController.signup
);

router.post(
  "/login",
  authController.login
);

router.post(
  "/forgot-password",
  authController.forgotPassword
);

router.post(
  "/reset-password/:token",
  authController.resetPassword
);

// ================= PROTECTED ROUTES =================

router.put(
  "/profile",
  authMiddleware,
  authController.updateProfile
);

router.put(
  "/password",
  authMiddleware,
  authController.updatePassword
);

module.exports = router;