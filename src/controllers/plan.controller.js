const  problemModel = require("../models/problem.model");


async function getTodayPlan(req, res) { 
    try{ 
         const user = req.user;
         const { id } = req.params;
        const today = new Date();

        //OverDue Problems
        const overdueProblem = await problemModel.find({
        user: user._id,
        nextRevision: { $lt: today }
        })
        .select("title link difficulty topic -_id")
        .limit(3);
        //Revision tasks
        const revisionProblem = await problemModel.find({
            user: user._id,
            nextRevision: { $lte: today }
        })
        .select("title link difficulty topic -_id")
        .limit(5);

        //retry tasks
        const retryProblem = await problemModel.find({
            user: user._id,
            status: "attempted",
        })
        .select("title link difficulty topic -_id")
        .limit(3);

        const plan = { 
            overdue: overdueProblem,
            revise: revisionProblem,
            retry: retryProblem,
            suggestedNewProblem: 2,
        };

        return res.status(200).json({
            message: "Today's plan generated",
            plan,
        });
    }catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Error generating daily plan"
    });

  }
}

module.exports = { getTodayPlan }
    