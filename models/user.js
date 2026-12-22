const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,  // no () — just the function reference
    }
    // username → plugin adds this automatically
    // password → plugin handles as hash + salt, never store plain password
});

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model("User", userSchema);