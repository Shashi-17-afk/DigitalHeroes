/**
 * qualityScorer.js
 * Deterministic scoring logic for README quality assessment.
 * Returns three scores: completeness, documentation, beginnerFriendly (0-100 each).
 */

/**
 * Counts words in a string
 * @param {string} str
 * @returns {number}
 */
function wordCount(str) {
  if (!str || !str.trim()) return 0;
  return str.trim().split(/\s+/).length;
}

/**
 * Checks if a string is meaningfully filled (not just whitespace)
 * @param {string} str
 * @returns {boolean}
 */
function isFilled(str) {
  return typeof str === 'string' && str.trim().length > 0;
}

/**
 * Checks if a string has substantial content (more than a few words)
 * @param {string} str
 * @param {number} minWords
 * @returns {boolean}
 */
function isSubstantial(str, minWords = 5) {
  return wordCount(str) >= minWords;
}

/**
 * Calculates completeness score based on how many fields are filled.
 * @param {Object} formData
 * @returns {number} 0-100
 */
function calcCompleteness(formData) {
  const fields = [
    { key: 'projectName', weight: 15 },
    { key: 'description', weight: 15 },
    { key: 'techStack', weight: 10 },
    { key: 'features', weight: 15 },
    { key: 'installCommand', weight: 10 },
    { key: 'usageInstructions', weight: 10 },
    { key: 'authorName', weight: 10 },
    { key: 'githubUrl', weight: 10 },
    { key: 'license', weight: 5 },
  ];

  let score = 0;
  for (const field of fields) {
    const val = formData[field.key];
    if (isFilled(val)) {
      score += field.weight;
    }
  }

  return Math.min(100, score);
}

/**
 * Calculates documentation quality score based on content depth.
 * @param {Object} formData
 * @returns {number} 0-100
 */
function calcDocumentation(formData) {
  let score = 0;

  // Description quality
  const descWords = wordCount(formData.description);
  if (descWords >= 20) score += 25;
  else if (descWords >= 10) score += 15;
  else if (descWords >= 3) score += 8;

  // Features detail
  const featuresRaw = formData.features || '';
  const featuresList = featuresRaw.split(/[\n,]+/).filter((s) => s.trim().length > 0);
  if (featuresList.length >= 5) score += 25;
  else if (featuresList.length >= 3) score += 18;
  else if (featuresList.length >= 1) score += 10;

  // Tech stack detail
  const techItems = (formData.techStack || '').split(/[\n,]+/).filter((s) => s.trim().length > 0);
  if (techItems.length >= 4) score += 20;
  else if (techItems.length >= 2) score += 13;
  else if (techItems.length >= 1) score += 7;

  // Usage instructions quality
  if (isSubstantial(formData.usageInstructions, 15)) score += 20;
  else if (isSubstantial(formData.usageInstructions, 5)) score += 12;
  else if (isFilled(formData.usageInstructions)) score += 5;

  // GitHub URL adds credibility
  if (isFilled(formData.githubUrl)) score += 10;

  return Math.min(100, score);
}

/**
 * Calculates beginner-friendliness score.
 * @param {Object} formData
 * @returns {number} 0-100
 */
function calcBeginnerFriendly(formData) {
  let score = 0;

  // Clear install command
  if (isFilled(formData.installCommand)) {
    score += 25;
    // Bonus if it's a standard command
    const cmd = formData.installCommand.toLowerCase();
    if (cmd.includes('npm') || cmd.includes('pip') || cmd.includes('yarn') || cmd.includes('mvn')) {
      score += 10;
    }
  }

  // Usage instructions exist
  if (isSubstantial(formData.usageInstructions, 10)) score += 25;
  else if (isFilled(formData.usageInstructions)) score += 15;

  // Features are clear
  const featuresList = (formData.features || '').split(/[\n,]+/).filter((s) => s.trim().length > 0);
  if (featuresList.length >= 3) score += 15;
  else if (featuresList.length >= 1) score += 8;

  // Tech stack listed
  if (isFilled(formData.techStack)) score += 10;

  // Description is clear
  if (isSubstantial(formData.description, 10)) score += 10;
  else if (isFilled(formData.description)) score += 5;

  // License is specified (professionalism indicator)
  if (isFilled(formData.license)) score += 5;

  return Math.min(100, score);
}

/**
 * Returns the color class for a given score
 * @param {number} score
 * @returns {'excellent' | 'good' | 'fair' | 'poor'}
 */
export function getScoreGrade(score) {
  if (score >= 80) return 'excellent';
  if (score >= 60) return 'good';
  if (score >= 40) return 'fair';
  return 'poor';
}

/**
 * Returns a text label for a given score
 * @param {number} score
 * @returns {string}
 */
export function getScoreLabel(score) {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs Work';
}

/**
 * Main export: calculates all three quality scores.
 * @param {Object} formData
 * @returns {{ completeness: number, documentation: number, beginnerFriendly: number }}
 */
export function calculateScores(formData) {
  if (!formData || typeof formData !== 'object') {
    return { completeness: 0, documentation: 0, beginnerFriendly: 0 };
  }

  return {
    completeness: calcCompleteness(formData),
    documentation: calcDocumentation(formData),
    beginnerFriendly: calcBeginnerFriendly(formData),
  };
}
