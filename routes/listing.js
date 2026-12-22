const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn , isOwner , validateListing} = require("../middleware.js");
//listingcontroller
const liscon = require("../controller/listing.js");

const { storage } = require('../cloudConfig.js');
const multer = require('multer');
const upload = multer({storage});


router.route("/")
.get(wrapAsync(liscon.index))//index.route
.post(isLoggedIn, upload.single('image'), validateListing, wrapAsync(liscon.createListing));//create listing route with multer

// new route
router.get("/new", isLoggedIn, liscon.renderNewForm);


router.route("/:id")
.get(wrapAsync(liscon.showListing))//show route
.put(isLoggedIn, isOwner, upload.single('image'), validateListing, wrapAsync(liscon.updateListing))//update route
.delete(isLoggedIn, isOwner, wrapAsync(liscon.deleteListing));//delete route


// edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(liscon.renderEditForm));


module.exports = router;