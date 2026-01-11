import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  googleId: String,

  streak: { type: Number, default: 0 },
  lastActiveDate: String,

  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("User", userSchema);
