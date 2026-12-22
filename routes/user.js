const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const usercon=require("../controller/users.js");//user controller

router.route("/signup")
.get(usercon.renderSignup)//signup page
.post(usercon.signup);//after entering data


router.route("/login")
.get(usercon.renderLogin)//login page
.post(saveRedirectUrl, passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
}), usercon.login);//after entering data


//logout route
router.get("/logout", usercon.logout);

module.exports = router;