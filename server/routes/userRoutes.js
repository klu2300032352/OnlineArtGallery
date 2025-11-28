import express from "express";
import { isAdmin, isAuthenticated } from "../middleware/authMiddleware.js";

import { getAllUsers } from "../controllers/adminControllers.js";

import {
  registerUser,
  loginUser,
  logoutUser,
  getMyProfile,
  updatePassword,
  updateProfile,
  subscribe,
  updateAvatar,
  getUserProfile,
  sendMailFromContact,
} from "../controllers/userControllers.js";

const router = express.Router();

// public routes
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/user/:id").get(getUserProfile);
router.route("/subscribe").post(subscribe);
router.route("/send/email").post(sendMailFromContact);

// protected user routes
router.route("/logout").get(isAuthenticated, logoutUser);
router.route("/profile/me").get(isAuthenticated, getMyProfile);
router.route("/profile/update").put(isAuthenticated, updateProfile);
router.route("/password/update").put(isAuthenticated, updatePassword);
router
  .route("/profile/avatar/update")
  .put(isAuthenticated, updateAvatar);

// admin routes
router
  .route("/admin/users")
  .get(isAuthenticated, isAdmin, getAllUsers);

export default router;
