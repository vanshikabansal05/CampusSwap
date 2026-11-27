require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Listing = require("./models/Listing");
const Favorite = require("./models/Favorite");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteMany({});
  await Listing.deleteMany({});
  await Favorite.deleteMany({});

  const [rahul, priya] = await User.create([
    { name: "Rahul Sharma", email: "rahul@test.com", password: "123456", phone: "9876543210", college: "GNIOT", year: "3rd Year" },
    { name: "Priya Singh", email: "priya@test.com", password: "123456", phone: "9123456780", college: "GNIOT", year: "2nd Year" },
  ]);

  const listings = await Listing.insertMany([
    { title: "Java Programming Book", desc: "Complete Java reference, no torn pages.", price: 350, category: "Books", condition: "Good condition", location: "GNIOT", seller: rahul._id },
    { title: "Engineering Mathematics Notes", desc: "Handwritten notes for 1st and 2nd year.", price: 150, category: "Books", condition: "Used", location: "GNIOT", seller: priya._id },
    { title: "Scientific Calculator", desc: "Casio fx-991EX, works perfectly.", price: 600, category: "Gadgets", condition: "Almost new", location: "GNIOT", seller: rahul._id },
    { title: "Hoodie (Size M)", desc: "Black hoodie, worn a few times.", price: 400, category: "Clothing", condition: "Good condition", location: "GNIOT", seller: priya._id },
    { title: "Wireless Earphones", desc: "Boat earphones with charging case.", price: 900, category: "Accessories", condition: "Almost new", location: "GNIOT", seller: priya._id },
    { title: "Table Lamp", desc: "LED study lamp for hostel room.", price: 250, category: "Others", condition: "Brand new", location: "GNIOT", seller: rahul._id },
  ]);

  // Rahul saves Priya's hoodie
  await Favorite.create({ user: rahul._id, listing: listings[3]._id });

  console.log("Database seeded!");
  console.log("Login: rahul@test.com / 123456  or  priya@test.com / 123456");
  process.exit();
}

seed().catch((err) => {
  console.log(err.message);
  process.exit(1);
});