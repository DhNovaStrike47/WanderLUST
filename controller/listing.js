const Listing=require("../models/listing.js");
const { isLoggedIn , isOwner , validateListing} = require("../middleware.js");


// index route
// helper to safely escape regex special characters
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports.index = async (req, res) => {
    const { search } = req.query;
     console.log("SEARCH QUERY RECEIVED:", search);
    let alllistings;

    if (search && search.trim()) {
        const safeSearch = escapeRegex(search.trim());
        alllistings = await Listing.find({
            $or: [
                { title: { $regex: safeSearch, $options: "i" } },
                { location: { $regex: safeSearch, $options: "i" } },
                { country: { $regex: safeSearch, $options: "i" } },
                { description: { $regex: safeSearch, $options: "i" } },
            ]
        });
    } else {
        alllistings = await Listing.find({});
    }

    res.render("listings/index.ejs", { alllistings, search });
};

//new route 
module.exports.renderNewForm = (req, res) => {
        res.render("listings/new.ejs");
};

//show route
module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
    .populate({path:"reviews",
        populate:{
            path:"author"
        }
    })
    .populate("owner");
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing });
};

//create route
module.exports.createListing = async (req, res) => {
    let listing = req.body.listing;
    let url = req.file ? req.file.path : "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?w=300";
    let filename = req.file ? req.file.filename : "default";

    const newListing = new Listing(listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename }; // ← set from cloudinary
    await newListing.save();
    
    console.log("req.file:", req.file); // ← keep this for debugging
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

//edit route
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url; // Store the original image URL
    originalImageUrl = originalImageUrl.replace("/upload/", "/upload/h_300,w_250/"); // Resize the image to width 300px
    res.render("listings/edit.ejs", { listing ,originalImageUrl});
};

//update route
module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, req.body.listing, {
        runValidators: true,
        new: true,
    });
    
    if (req.file) {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();
    }
    
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

//delete route
module.exports.deleteListing = async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};