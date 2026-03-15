const problemModel = require("../models/problem.model");
const userModel = require("../models/user.model");

async function getDashboard( req, res ) {
    try{ 
        /**
         * 1. calculate total problems
         * 2. calculate solved problems
         * 3. calculate revision problems
         * 4. calculate attempted problems
         */
        const user = req.user;

        const today = new Date();

        // we are using countDocuments instead of find because find give all data and countDocuments only calculate
        const totalProblems = problemModel.countDocuments({
            user: user._id,
        });

        const solvedProblems = problemModel.countDocuments({
            user: user._id,
            status: "solved",
        });

        const revisionProblems = problemModel.countDocuments({
            user: user._id,
            nextRevision: { $lte: today }
        });

        const attemptedProblems = problemModel.countDocuments({
            user: user._id,
            status: "attempted"
        });



        const currentStreak = user.streak; // You can implement streak logic based on your requirements

        const [
            totalProblemsCount,
            solvedProblemsCount,
            revisionProblemsCount,
            attemptedProblemsCount,
        ] = await Promise.all([
            totalProblems,
            solvedProblems,
            revisionProblems,
            attemptedProblems,
        ]);

        return res.status(200).json({
            totalProblems: totalProblemsCount,
            solvedProblems: solvedProblemsCount,
            revisionProblems: revisionProblemsCount,
            attemptedProblems: attemptedProblemsCount,
            leetcodeProfile: `https://leetcode.com/${user.leetcodeUsername}`,
        });

        

    }catch(err){
        console.log(err);

        return res.status(500).json({
            message: "Error fetching dashboard data"
        });
    }
}

module.exports = { getDashboard };
