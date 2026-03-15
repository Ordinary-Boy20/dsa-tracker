const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");


const router = express.Router();


router.post("/register", authController.registerUser);

router.post("/login", authController.loginUser)

router.patch("/leetcode", authMiddleware, authController.updateLeetcodeUsername)

module.exports = router ;