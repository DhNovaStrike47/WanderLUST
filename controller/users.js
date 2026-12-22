const User = require("../models/user.js");

//render signup page
module.exports.renderSignup = (req, res) => {
    res.render("users/signup");
};

//signup route after entering the data 
module.exports.signup = async (req, res, next) => {
    try {
        const { email, username, password } = req.body;
        const user = new User({ email, username });
        const registeredUser = await User.register(user, password);

        //automatic login after signup
        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        });
        
        // wrap req.login in a promise so async/await works properly
        await new Promise((resolve, reject) => {
            req.login(registeredUser, (err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        
    } catch(e) {
    console.log("SIGNUP ERROR:", e); // add this
    req.flash("error", e.message);
    res.redirect("/signup");
}
};

//login page 
module.exports.renderLogin = (req, res) => {
    res.render("users/login");
};

//login page after entering data
module.exports.login = (req, res) => {
    req.flash("success", "Welcome back to Wanderlust!");
    const redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

//logout route
module.exports.logout =  (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        req.flash("success", "Logged out successfully!");
        res.redirect("/listings");
    });
};