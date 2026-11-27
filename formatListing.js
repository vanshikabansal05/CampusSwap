const emojis = {
  Books: "📘",
  Gadgets: "💻",
  Clothing: "👕",
  Accessories: "🎧",
  Others: "⚙️",
};

module.exports = function formatListing(l) {
  const s = l.seller && l.seller.name ? l.seller : null;

  return {
    id: l._id,
    title: l.title,
    price: l.price,
    condition: l.condition,
    category: l.category,
    desc: l.desc,
    location: l.location,
    status: l.status,
    emoji: emojis[l.category] || "📦",
    image: l.image || "",
    seller: s ? s.name + (s.year ? " (" + s.year + ")" : "") : "Unknown",
    phone: s && s.phone ? s.phone : "Seller has not added a phone number",
  };
};