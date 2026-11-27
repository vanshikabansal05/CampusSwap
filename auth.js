const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

function userData(u) {
  return {
    id: u._id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    college: u.college,
    year: u.year,
  };
}

function makeToken() {
  return (
    Math.random().toString(36).slice(2) +
    Math.random().toString(36).slice(2) +
    Date.now().toString(36)
  );
}

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const token = makeToken();
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      token,
    });

    res.json({ user: userData(user), token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: (email || "").toLowerCase() });

    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Wrong email or password" });
    }

    user.token = makeToken();
    await user.save();

    res.json({ user: userData(user), token: user.token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/profile", auth, async (req, res) => {
  try {
    const { name, phone, college, year } = req.body;

    if (phone && !/^\d{10}$/.test(phone)) {
      return res.status(400).json({ message: "Phone number must be exactly 10 digits" });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, phone, college, year },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(userData(user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/password", auth, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.userId);

    if (!user || user.password !== oldPassword) {
      return res.status(400).json({ message: "Old password is wrong" });
    }

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;