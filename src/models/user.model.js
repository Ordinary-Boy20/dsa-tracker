const mongoose = require("mongoose");


const userSchema = mongoose.Schema({

    username: {
        type: String,
        required: true,
        unique: true,
    },

    leetcodeUsername: {
        type: String,
        default: "",
    },

    email : {
        type: String,
        required: true,
        unique: true,
    },

    password: {
        type: String,
        required: true,
    },

    streak: {
        type: Number,
        default: 0,
    },

    maxStreak: {
        type: Number,
        default: 0,
    },

    lastActiveDate: {
        type: Date,
        default: null,
    },

})

const userModel = mongoose.model("user", userSchema);

module.exports = userModel ;