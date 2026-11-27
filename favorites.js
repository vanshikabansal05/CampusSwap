const express = require("express");
const Favorite = require("../models/Favorite");
const auth = require("../middleware/auth");
const formatListing = require("../utils/formatListing");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const favs = await Favorite.find({ user: req.userId }).populate({
      path: "listing",
      populate: { path: "seller", select: "name year phone" },
    });

    const list = favs.filter((f) => f.listing).map((f) => formatListing(f.listing));
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/:listingId", auth, async (req, res) => {
  try {
    const exists = await Favorite.findOne({ user: req.userId, listing: req.params.listingId });
    if (!exists) {
      await Favorite.create({ user: req.userId, listing: req.params.listingId });
    }
    res.json({ message: "Saved" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/:listingId", auth, async (req, res) => {
  try {
    await Favorite.deleteOne({ user: req.userId, listing: req.params.listingId });
    res.json({ message: "Removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
