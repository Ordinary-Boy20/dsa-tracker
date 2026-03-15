// src/utils/revisionScheduler.js

// spaced repetition intervals (in days)
const revisionSchedule = [1, 3, 7, 14, 30];

/**
 * Calculate next revision date based on revision count
 * @param {number} revisionCount
 * @returns {Date}
 */
function getNextRevisionDate(revisionCount) {

  const daysToAdd = revisionSchedule[revisionCount] || 30;
  
  const today = new Date();

  const nextRevision = today;
  
  nextRevision.setDate(nextRevision.getDate() + daysToAdd);

  return nextRevision;
}

module.exports = { getNextRevisionDate };