if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRoutes = require("./routes/listing.js");
const reviewRoutes = require("./routes/reviews.js");
const userRoutes = require("./routes/user.js");

const dbUrl = process.env.MONGO_URL;
const secret = process.env.SECRET;
const port = process.env.PORT || 8080;

if (!dbUrl || !secret) {
    throw new Error("MONGO_URL or SECRET is missing");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect(dbUrl)
    .then(() => console.log("connected to database"))
    .catch((err) => console.log(err));

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: { secret },
    touchAfter: 24 * 3600,
});
store.on("error", (err) => console.log("SESSION STORE ERROR", err));

app.use(session({
    store,
    secret,
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 3,
        httpOnly: true,
    },
}));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);
app.use("/", userRoutes);

app.use((req, res, next) => {
    next(new ExpressError("Page not found", 404));
});

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    let { statusCode = 500 } = err;
    if (err.name === "ValidationError") statusCode = 400;
    if (err.name === "CastError") {
        statusCode = 400;
        err.message = `Invalid ${err.path}: ${err.value}`;
    }
    res.status(statusCode).render("error.ejs", { err });
});

app.listen(port, () => console.log(`server is running on port ${port}`));