const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const initDB = async () => {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("connected to database");

    const owner = await User.findOne({});
    if (!owner) {
        throw new Error("No user found. Sign up on your site first.");
    }

    await Listing.deleteMany({}); // removes all existing listings
    const data = initData.data.map((obj) => ({ ...obj, owner: owner._id }));
    await Listing.insertMany(data);
    console.log(`database initialized with ${data.length} listings`);
};

initDB()
    .catch((err) => console.log(err.message))
    .finally(() => mongoose.disconnect());