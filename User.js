const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  phone: { type: String, default: "" },
  college: { type: String, default: "" },
  year: { type: String, default: "" },
  token: { type: String, default: "" }, // random login token, created at login/signup
});

module.exports = mongoose.model("User", userSchema);
