const express = require('express');
const router = express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAync.js");
const ExpressError=require("../utils/ExpressError.js");
const{listingSchema,reviewSchema}=require("../schema.js");
const Review=require("../models/reviews.js");
const Listing=require("../models/listing.js");
const { validateReview, isLoggedIn, isReviewAuthor}=require("../middleware.js");
const revcon=require("../controller/reviews.js");//reviewcontroller


//create review route
router.post("/", validateReview,isLoggedIn, wrapAsync(revcon.createReview));

// delete review route
router.delete("/:reviewId",isLoggedIn, isReviewAuthor, wrapAsync(revcon.deleteReview));

module.exports = router;