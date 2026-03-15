const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const problemController = require("../controllers/problem.controller")

const router = express.Router();

// create a route for problem api

/** 
 * POST: /api/problems
 * Description: Create a new problem for the authenticated user.
 * Access: Private (requires authentication)
 */
router.post("/",authMiddleware, problemController.createProblem)

/** 
 * GET: /api/problems
 * Description: Get all problems for the authenticated user.
 */
router.get("/",authMiddleware,problemController.getProblem)

/** 
 * GET: /api/problems/revision
 * Description: Get all problems that need revision.
 * Access: Private (requires authentication)
 */
router.get("/revision" , authMiddleware, problemController.getRevisionProblem )

/** 
 * Patch: /api/problems/:id/solve
 * Description: Mark a problem as solved and schedule the next revision date.
 * Access: Private (requires authentication)
 */
router.patch("/:id/solve", authMiddleware, problemController.solveProblem)

/** 
 * Patch: /api/problems/:id/attempt
 * Description: Mark a problem as attempted.
 * Access: Private (requires authentication)
 */
router.patch("/:id/attempt", authMiddleware, problemController.attemptProblem)

/** 
 * Patch: /api/problems/:id/review
 * Description: Mark a problem for review and schedule the next revision date based on the spaced repetition algorithm.
 * Access: Private (requires authentication)
 */
router.patch("/:id/review", authMiddleware, problemController.reviewProblem)

/**
 * Patch: /api/problems/:id/notes
 * Description: Add or update notes for a problem.
 * Access: Private (requires authentication)
 */
router.patch("/:id/notes", authMiddleware, problemController.addNotesToProblem)




module.exports = router;