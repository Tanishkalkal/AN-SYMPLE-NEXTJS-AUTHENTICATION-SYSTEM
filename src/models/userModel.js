import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "please provide an username"],
    unique: true,
  },
  password: { type: String, required: [true, "please provide a password"] },
  username: {
    type: String,
    required: [true, "please provide an username"],
    unique: true,
  },
  isVerified: { type: Boolean, default: false },
  isAdmin: { type: Boolean, default: false },
  forgotPasswordToken: String,
  forgotPasswordExpiry: Date,
  verificationToken: String,
  verificationTokenExpiry: Date,
});

const User = mongoose.models.user || mongoose.model("user", userSchema);

export default User;
