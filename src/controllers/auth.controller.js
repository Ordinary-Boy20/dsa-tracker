require("dotenv").config()
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs")


async function registerUser( req, res ) {

    const { username, email, password } = req.body;

    // check if user exist or not
    const isUserAlreadyExist = await userModel.findOne({

        $or:[
            { username },
            { email },
        ]
    })

    if(isUserAlreadyExist) {
        return res.status(409).json({
            message: "User already exist"
        })
    }

    // If user not exist
    const hash = await bcrypt.hash(password, 10);


    const user = await userModel.create({
        username,
        email,
        password :  hash,
    })

    const token = jwt.sign({
        userId: user._id
    }, process.env.JWT_SECRET)

    res.cookie("token", token);

    res.status(201).json({
        messgae: "User regester successfully",
        user : {
            id: user._id,
            username: user.username,
            email: user.email,
        },
        token
    })
}

async function loginUser( req, res ) { 

    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select("+password")



    if(!user ) {
        return res.status(401).json({
            message: "Email or password is invalid!"
        })
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({
            message: "Email or password is invalid!"
        })
    }

    const token = jwt.sign({userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d"})

    res.cookie("token", token);

    res.status(200).json({
        message: "User login successfully",
        user : {
            userId: user._id,
            name: user.username,
            email: user.email,

        },
         token
    })
}

async function updateLeetcodeUsername(req, res) {
    try {
        const user = req.user;
        const { leetcodeUsername } = req.body;

        user.leetcodeUsername = leetcodeUsername;

        await user.save();

        return res.status(200).json({
            message: "Leetcode username linked successfully",    
                leetcodeUsername: user.leetcodeUsername,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Error updating Leetcode username"
        });
    }
}

module.exports = { registerUser , loginUser, updateLeetcodeUsername };
