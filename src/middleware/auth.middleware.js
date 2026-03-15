require("dotenv").config()
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");


const authMiddleware = async function (req, res, next) {

    const token = req.cookies?.token;

    if(!token) {
        return res.status(401).json({
            message: "No token recieved ! Unauthorized"
        })
    }

    try{ 

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decoded.userId)

        req.user = user

        next();

    }catch(err){
        console.log(err);
        return res.status(401).json({
            message: " Unauthorized"
        })
}

}

module.exports = authMiddleware ;
