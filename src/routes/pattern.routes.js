const express = require("express");
const { getWeakPatterns } = require("../controllers/pattern.controller");
const auth = require("../middleware/auth.middleware");
const { getPatternRevisionSheet } = require("../controllers/pattern.controller");


const router = express.Router();


router.get("/pattern-sheet", auth, getPatternRevisionSheet);


router.get("/patterns", auth, getWeakPatterns);

module.exports = router;