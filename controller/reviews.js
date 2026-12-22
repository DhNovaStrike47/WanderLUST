const Review= require("../models/reviews");
const Listing=require("../models/listing");

module.exports.createReview = async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        throw new ExpressError("Listing not found!", 404);
    }
    const newreview = new Review(req.body.review);
  
    //author of the review is the current logged in user
      newreview.author = req.user._id;
      console.log("Current User:", req.user);   
      listing.reviews.push(newreview);
    
    await newreview.save();

    await listing.save();
    req.flash("success", "Review added successfully");
    console.log("Body:", req.body);

    //res.send("Review added successfully");
    res.redirect(`/listings/${req.params.id}`);
};

module.exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review deleted successfully");
    res.redirect(`/listings/${id}`);
};