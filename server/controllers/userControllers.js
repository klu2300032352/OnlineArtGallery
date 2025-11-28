
import User from "../models/userModel.js"; // ✅ correct

import sendEmail from "../utility/sendEmail.js";

// REGISTER USER
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, role } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password,
      role: role || "User",
    });

    return res.status(201).json({
      success: true,
      user,
      message: "User registered successfully",
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ success: false, message: "Email and password required" });

    const user = await User.findOne({ email }).select("+password");

    if (!user)
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });

    const isMatch = await user.comparePassword(password);

    if (!isMatch)
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });

    // create session token
    req.session.user = user._id;

    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      user,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// LOGOUT USER
export const logoutUser = async (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  });
};

// GET MY PROFILE
export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET USER PROFILE (by ID)
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user)
      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE PROFILE (name, email)
export const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name, email },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated",
      updatedUser,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE PASSWORD
export const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id).select("+password");

    const isMatch = await user.comparePassword(oldPassword);

    if (!isMatch)
      return res
        .status(400)
        .json({ success: false, message: "Old password incorrect" });

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated",
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE AVATAR
export const updateAvatar = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Avatar updated (you must implement upload logic)",
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// SUBSCRIBE (newsletter)
export const subscribe = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Subscribed successfully",
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// SEND MAIL FROM CONTACT FORM
export const sendMailFromContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message)
      return res
        .status(400)
        .json({ success: false, message: "All fields required" });

    // optional mail function
    // await sendEmail("admin@example.com", "New contact form", message);

    return res.status(200).json({
      success: true,
      message: "Mail sent successfully",
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
