const Listing=require("./models/listing.js");
const Review=require("./models/reviews.js");
const { listingSchema,reviewSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");

module.exports.isLoggedIn = (req, res, next) => {
    console.log(req.user);
    
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl; // save where they wanted to go
        req.flash("error", "You must be logged in to create a listing!");
        return res.redirect("/login");
    }
    next();
};
//because if wev login session is not there then we will not be able to 
// create a listing so we will redirect to login page and after login we 
// will redirect to the page where we wanted to go

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async (req, res, next) => {
    const { id } = req.params;
    //unknown person cant reach to the update route directly from request
    let listing=await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error", "You don't have permission to edit this listing!");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        throw new ExpressError(error.details.map(el => el.message).join(","), 400);
    } else {
        next();
    }
};
module.exports.validateReview=(req,res,next)=>{
     console.log("Review body:", req.body); // ← add this
    console.log("Rating type:", typeof req.body.review?.rating);
    let {error}=reviewSchema.validate(req.body,{convert:true});
    console.log(error);
    if(error){
        let errorMsg=error.details.map(el=>el.message).join(",");
        throw new ExpressError(error.details.map(el=>el.message).join(","),400);
    }else{
        next();
    }
};

module.exports.isReviewAuthor=async(req,res,next)=>{
    const {id,reviewId}=req.params;
    let review=await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error", "You don't have permission to delete this review!");
        return res.redirect(`/listings/${id}`);
    }
    next();
};