const mongoose = require("mongoose");

const ProblemSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    
    title: {
        type: String,
        required: true
    },

    topic: {
        type: String,
        required: true
    },

    patterns: [String],

    difficulty: {
        type: String,
        enum:{ 
        values: ["Easy","Medium","Hard"], 
        message: "Use difficulties",
        } 
    },

    link: String,

    platform: {
        type: String,
        default: "LeetCode"
    },

    status: {
        type: String,
        enum: ["new","attempted","solved","revising","mastered"],
        default: "new"
    },

    attempts: {
        type: Number,
        default: 0
    },

    notes: {
        type: String,
        default: "",
    }, 
    
    mistakeNotes: {
        type: String,
        default: "",
    },

    confidence: {
        type: Number,
        default: 0,
    },

    revisionCount: {
        type: Number,
        default: 0
    },

    lastSolved: Date,

    lastReviewed: Date,

    nextRevision: Date,

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

    },{timestamps:true});

const problemModel = mongoose.model("Problem",ProblemSchema);

module.exports = problemModel ;