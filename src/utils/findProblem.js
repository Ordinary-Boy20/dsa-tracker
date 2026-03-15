const problemModel = require("../models/problem.model");

async function findProblemByUser(problemId, userId) {

  const problem = await problemModel.findOne({
    _id: problemId,
    user: userId
  });

  if (!problem) {
    throw new Error("Problem not found");
  }

  return problem;
}

module.exports = { findProblemByUser };