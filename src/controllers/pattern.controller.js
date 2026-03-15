const problemModel = require("../models/problem.model");

async function getWeakPatterns(req, res) {
  try {

    const user = req.user;

    const problems = await problemModel.find({
      user: user._id
    });

    const patternStats = {};

    problems.forEach(problem => {

      if (!problem.patterns) return;

      problem.patterns.forEach(pattern => {

        if (!patternStats[pattern]) {
          patternStats[pattern] = {
            solved: 0,
            attempted: 0
          };
        }

        if (problem.status === "solved") {
          patternStats[pattern].solved += 1;
        }

        if (problem.status === "attempted") {
          patternStats[pattern].attempted += 1;
        }

      });

    });

    const weakPatterns = Object.keys(patternStats).map(pattern => {

      const { solved, attempted } = patternStats[pattern];

      const total = solved + attempted;

      const score = total === 0 ? 0 : attempted / total;

      return {
        pattern,
        solved,
        attempted,
        score
      };

    });

    weakPatterns.sort((a, b) => b.score - a.score);

    return res.json({
      weakPatterns
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Error analyzing patterns"
    });

  }
}


async function getPatternRevisionSheet(req, res) {

  try {

    const user = req.user;

    const problems = await problemModel.find({
      user: user._id,
      status: "solved"
    }).select("title patterns difficulty link -_id");

    const patternMap = {};

    problems.forEach(problem => {

      if (!problem.patterns) return;

      problem.patterns.forEach(pattern => {

        if (!patternMap[pattern]) {
          patternMap[pattern] = [];
        }

        patternMap[pattern].push({
          title: problem.title,
          difficulty: problem.difficulty,
          link: problem.link
        });

      });

    });

    return res.json(patternMap);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Error generating pattern revision sheet"
    });

  }

}

module.exports = { getWeakPatterns, getPatternRevisionSheet };

