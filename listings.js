const express = require("express");
const Listing = require("../models/Listing");
const User = require("../models/User");
const auth = require("../middleware/auth");
const formatListing = require("../utils/formatListing");

const router = express.Router();

async function addSeller(listing) {
  const seller = await User.findById(listing.seller).select("name year phone");
  return formatListing({ ...listing.toObject(), seller });
}

router.get("/", async (req, res) => {
  try {
    const list = await Listing.find({ status: "Active" }).sort({ _id: -1 });
    const result = await Promise.all(list.map(addSeller));
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/mine", auth, async (req, res) => {
  try {
    const list = await Listing.find({ seller: req.userId }).sort({ _id: -1 });
    const result = await Promise.all(list.map(addSeller));
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// One listing
router.get("/:id", async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(await addSeller(listing));
  } catch (error) {
    res.status(404).json({ message: "Product not found" });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { title, price, category, condition, description } = req.body;
    if (!title || !price || !category || !condition || !description) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const user = await User.findById(req.userId);
    const listing = await Listing.create({
      title,
      price,
      category,
      condition,
      desc: description,
      location: user.college || "Campus",
      seller: req.userId,
    });

    res.json({ id: listing._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }
    if (listing.seller.toString() !== req.userId) {
      return res.status(403).json({ message: "This is not your listing" });
    }

    if (req.body.price !== undefined) listing.price = req.body.price;
    if (req.body.status !== undefined) listing.status = req.body.status;
    await listing.save();

    res.json({ message: "Updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }
    if (listing.seller.toString() !== req.userId) {
      return res.status(403).json({ message: "This is not your listing" });
    }

    await listing.deleteOne();
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;