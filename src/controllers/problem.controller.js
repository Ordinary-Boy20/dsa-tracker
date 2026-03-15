/** 
 * Goal:

Create problem

Store user id

Save to database
 */

const problemModel = require("../models/problem.model");

const { findProblemByUser } = require("../utils/findProblem");

const { getNextRevisionDate } = require("../utils/revisionScheduler");

const { updateStreak } = require("../utils/updateStreak");



// Create a new problem for the authenticated user
async function createProblem(req, res) {

    try {

        const user = req.user;

        const { title, topic, patterns, difficulty, link } = req.body;

        const problems = await problemModel.create({
            username: user.username,
            title,
            topic,
            patterns,
            difficulty,
            link,
            user: user._id
        });

        return res.status(201).json({
            message: "Problem created successfully",
            username: user.username,
            problems
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Error in problem controller"
        });
    }
}

// Get all problems for the authenticated user, with optional filtering by topic, status, and difficulty
async function getProblem(req, res) {

    try {
        const user = req.user;
        const query = req.query;

        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;

        const skip = (page - 1) * limit;

        const filter = { 
            user: user._id,
        };

        // topic filter
        if(query.topic) {
            filter.topic = query.topic;
        }

        // status filter
        if(query.status) { 
            filter.status = query.status;
        }

        // search by title
        if (query.search) {
            filter.title = {
                $regex: query.search,
                $options: "i"
            };
        } 

        // difficulty filter
        if(query.difficulty) { 
            filter.difficulty = query.difficulty;
        }

        const problems= await problemModel.find(filter).select("title topic difficulty status patterns link notes mistakeNotes confidence ").skip(skip).limit(limit);

        return res.status(200).json({
            message: "Problems fetched successfully",
            count: problems.length,
            problems
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Error problems not fetching"
        });
    }
}

// Get all problems that need revision for the authenticated user
async function getRevisionProblem( req, res) {
    try{ 

        const user = req.user;

        const today = new Date() ;

        const problems = await problemModel.find({
            user: user._id,
            nextRevision:{ $lte: today }
        }).select("title topic difficulty status patterns link notes mistakeNotes confidence ").sort({ nextRevision: 1 });

        return res.status(200).json({
            count: problems.length,
            problems,
        })


    }catch(err){
        console.log(err);

        res.status(500).json({
            message: "Error problems not fetching in getRevisionProblem section"
        });
    }
}

// Mark a problem as solved and schedule the next revision date based on the spaced repetition algorithm
async function solveProblem( req, res) { 
    /** 
     * 1. find problem with the help of problem id and user id
     * 2. set revision schedule
     * 3. add new revision date
     * 4. save the problem with the revision date
     */
    try{ 

        const user = req.user;
        const { id } = req.params;

        const problem = await findProblemByUser(id, user._id);

        // This array defines when revisions should happen.
        const revisionSchedule = [1,3,7,14,30];

        // How many times has this problem been revised?
        const revisionindex = problem.revisionCount;
        
        // Get the number of days until the next revision based on the schedule. If we've gone through the entire schedule, default to 30 days.
        const daysToAdd = revisionSchedule[revisionindex] || 30;

        // Calculate the next revision date by adding the appropriate number of days to the current date.
        const nextRevision = new Date();
        nextRevision.setDate(nextRevision.getDate() + daysToAdd);

        problem.status = "solved";
        problem.nextRevision = nextRevision;

        // Update the last solved date to the current date and increment the revision count.
        problem.lastSolved = new Date();

        // Increment the revision count to indicate that the problem has been revised one more time.
        problem.revisionCount = revisionindex + 1;

        updateStreak(user);

        await user.save();
        await problem.save();

        return res.status(200).json({
            message: "Problem solved and revision scheduled",
            problem
        })


    }catch(err){
        console.log(err);
        res.status(500).json({
            message: "Error in solving problem and scheduling revision"
        })
    }
}

// Mark a problem as attempted and increment the attempt count
async function attemptProblem(req, res) {
  try {
    const user = req.user;
    const { id } = req.params;

    const problem = await findProblemByUser(id, user._id);

    problem.attempts += 1;
    problem.status = "attempted";

    await problem.save();

    return res.status(200).json({
      message: "Attempt recorded",
      problem
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Error recording attempt"
    });
  }
}

// Mark a problem for review and schedule the next revision date based on the spaced repetition algorithm
async function reviewProblem(req, res ) { 
    try{ 

        const user = req.user;
        const { id } = req.params;

        const problem = await findProblemByUser(id, user._id);

        const nextRevision = getNextRevisionDate(problem.revisionCount);

        const today = new Date();

        problem.status = "revising";

        problem.nextRevision = nextRevision;

        problem.lastReviewed = today ;

        problem.revisionCount += 1;

        await problem.save();

        return res.status(200).json({ 
            message: "Problem reviewed successfully", 
            problem 
        })

    }catch(err){
        console.log(err);
        res.status(500).json({ 
            message: "Error in reviewing problem" 
        })
    }
}

// Add or update notes for a problem
async function addNotesToProblem(req, res) { 
    try {

    const user = req.user;
    const { id } = req.params;
    const { notes } = req.body;

    const problem = await findProblemByUser(id, user._id);

    problem.notes = notes;

    await problem.save();

    return res.status(200).json({
      message: "Notes updated successfully",
      problem
    });

  } catch (err) {

    console.log(err);

    return res.status(500).json({
      message: "Error updating notes"
    });

  }

}

async function addMistakesNotes(req, res) {
    try {
        const user = req.user;
        const { id } = req.params;
        const { mistakeNotes } = req.body;

        const problem = await findProblemByUser(id, user._id);

        problem.mistakeNotes = mistakeNotes;

        await problem.save();

        return res.status(200).json({
            message: "Mistake notes updated successfully",
            problem
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Error updating mistake notes"
        });
    }
}


module.exports = { 
    createProblem, 
    getProblem, 
    getRevisionProblem, 
    solveProblem,
    attemptProblem,
    reviewProblem,
    addNotesToProblem,
    addMistakesNotes
};
