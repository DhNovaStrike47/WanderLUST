    require('dotenv').config();
console.log("ENV CHECK:", process.env.CLOUD_NAME, process.env.CLOUD_API_KEY);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAync.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");
const Review = require("./models/reviews.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");



const listingRoutes = require("./routes/listing.js");
const reviewRoutes = require("./routes/reviews.js");
const userRoutes=require("./routes/user.js");

app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.urlencoded({ extended: true }));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));



// session setup
const sessionOptions = {
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 1000 * 60 * 60 * 24 * 3,
        maxAge: 1000 * 60 * 60 * 24 * 3,
        httpOnly: true,
    },
};
app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// flash locals — must be after session and flash setup
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});
/*
app.get("/fakeUser", async (req, res) => {
    const user = new User({ 
        email: "fake@example.com", username: "fakeuser" });

        let registeredUser=await User.register(fakeuser,"fakee");
        res.send(registeredUser);
});*/

async function main() {
    await mongoose.connect(MONGO_URL);
}
main().then(() => {
    console.log("connected to database");
}).catch((err) => {
    console.log(err);
});

/*app.get("/", (req, res) => {
    res.send("hi, I am root");
});*/

app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);
app.use("/", userRoutes);

// 404
app.use((req, res, next) => {
    next(new ExpressError("Page not found", 404));
});

// error handler
app.use((err, req, res, next) => {
    // if response already sent, don't try to send again
    if (res.headersSent) {
        return next(err);
    }
    
    let { statusCode = 500, message = "Something went wrong" } = err;
    if (err.name === "ValidationError") {
        statusCode = 400;
        err.message = err.message;
    }
    if (err.name === "CastError") {
        statusCode = 400;
        err.message = `Invalid ${err.path}: ${err.value}`;
    }
    res.status(statusCode).render("error.ejs", { err });
});

app.listen(8080, () => {
    console.log("server is running on port 8080");
});