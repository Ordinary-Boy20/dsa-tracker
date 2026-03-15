const express = require("express");
const { getTodayPlan } = require("../controllers/plan.controller");
const authMiddleware = require("../middleware/auth.middleware");


const router = express.Router();

router.get("/today",authMiddleware, getTodayPlan)

module.exports = router;