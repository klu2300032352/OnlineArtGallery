import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  role: { type: String, default: "User" },
  createdAt: { type: Date, default: Date.now },
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  return enteredPassword === this.password; // For demo; replace with bcrypt
};

const User = mongoose.model("User", userSchema);

export default User; // ✅ default export
