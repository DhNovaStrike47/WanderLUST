const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const review=require("./reviews.js");
const listingSchema = new Schema({
    title:{
            type:String,
            required:true,
    },
    description:String,
    image:{
        filename: String,
        url: {
            type: String,
            default: "https://unsplash.com/photos/tropical-beach-sunset-with-a-silhouetted-palm-tree-RNZCFud7ziE",
            set: (v) => v === "" ? "https://unsplash.com/photos/tropical-beach-sunset-with-a-silhouetted-palm-tree-RNZCFud7ziE" : v,
        },
    },
    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [0, "Price cannot be negative"],
    },
    location:String,
    country:String,
    reviews: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Review"
}],
owner:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
},

});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing.reviews.length > 0) {
        await review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;