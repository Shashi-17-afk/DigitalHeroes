/**
 * QualityScore.jsx
 * Displays three circular progress ring score indicators:
 * Completeness, Documentation, and Beginner Friendliness.
 *
 * Uses SVG stroke-dashoffset animation for the rings.
 * Fully deterministic — no API calls.
 */

import { useMemo } from 'react';
import { calculateScores, getScoreGrade, getScoreLabel } from '../utils/qualityScorer.js';

// SVG circle math
const RADIUS = 36;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // ≈ 226.19

/**
 * Calculates the SVG stroke-dashoffset for a given score (0-100)
 * @param {number} score
 * @returns {number}
 */
function getDashOffset(score) {
  const clampedScore = Math.max(0, Math.min(100, score || 0));
  return CIRCUMFERENCE - (clampedScore / 100) * CIRCUMFERENCE;
}

/**
 * Single circular score ring
 * @param {{ score: number, label: string, id: string }} props
 */
function ScoreRing({ score, label, id }) {
  const grade = getScoreGrade(score);
  const gradeLabel = getScoreLabel(score);
  const dashOffset = getDashOffset(score);
  const safeScore = Math.round(Math.max(0, Math.min(100, score || 0)));

  return (
    <div
      className="score-card"
      aria-label={`${label}: ${safeScore} out of 100 — ${gradeLabel}`}
    >
      {/* Ring */}
      <div className="score-ring-container">
        <svg
          className="score-ring-svg"
          viewBox="0 0 80 80"
          aria-hidden="true"
          focusable="false"
        >
          {/* Background track */}
          <circle
            className="score-ring-bg"
            cx="40"
            cy="40"
            r={RADIUS}
          />
          {/* Score fill */}
          <circle
            className={`score-ring-fill score-ring-fill--${grade}`}
            cx="40"
            cy="40"
            r={RADIUS}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{
              transform: 'rotate(-90deg)',
              transformOrigin: 'center',
            }}
          />
        </svg>

        {/* Center text */}
        <div className="score-ring-text" aria-hidden="true">
          <span className={`score-ring-number score-ring-number--${grade}`} id={id}>
            {safeScore}
          </span>
          <span className="score-ring-percent">/ 100</span>
        </div>
      </div>

      {/* Label + Grade */}
      <p className="score-card__title">{label}</p>
      <span className={`score-card__grade score-card__grade--${grade}`}>
        {gradeLabel}
      </span>
    </div>
  );
}

/**
 * @param {{ formData: Object }} props
 */
function QualityScore({ formData }) {
  // Recalculate scores whenever formData changes
  const scores = useMemo(() => {
    try {
      return calculateScores(formData);
    } catch {
      return { completeness: 0, documentation: 0, beginnerFriendly: 0 };
    }
  }, [formData]);

  const overallScore = Math.round(
    (scores.completeness + scores.documentation + scores.beginnerFriendly) / 3
  );

  return (
    <section className="card" aria-label="README Quality Score">
      <div className="card__header">
        <div className="card__header-left">
          <div className="card__icon card__icon--violet" aria-hidden="true">⭐</div>
          <div>
            <h2 className="card__title">Quality Score</h2>
            <p className="card__subtitle">Updates in real-time as you type</p>
          </div>
        </div>
        <div
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-muted)',
            textAlign: 'right',
          }}
          aria-label={`Overall score: ${overallScore} out of 100`}
        >
          <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)', color: 'var(--color-text-accent)' }}>
            {overallScore}
          </div>
          <div>Overall</div>
        </div>
      </div>

      <div className="card__body">
        {/* Three score rings */}
        <div className="scores-grid" role="list" aria-label="Quality score breakdown">
          <div role="listitem">
            <ScoreRing
              id="score-completeness"
              score={scores.completeness}
              label="Completeness"
            />
          </div>
          <div role="listitem">
            <ScoreRing
              id="score-documentation"
              score={scores.documentation}
              label="Documentation"
            />
          </div>
          <div role="listitem">
            <ScoreRing
              id="score-beginner"
              score={scores.beginnerFriendly}
              label="Beginner Friendly"
            />
          </div>
        </div>

        {/* Overall progress bar */}
        <div className="score-overall" aria-label={`Overall quality score: ${overallScore}%`}>
          <div
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}
          >
            <span className="score-overall__label">Overall README Quality</span>
            <span className="score-overall__value">{overallScore}%</span>
          </div>
          <div className="score-overall__bar" role="progressbar" aria-valuenow={overallScore} aria-valuemin={0} aria-valuemax={100}>
            <div
              className="score-overall__fill"
              style={{ width: `${overallScore}%` }}
            />
          </div>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--space-3)' }}>
            {overallScore >= 80
              ? '🌟 Excellent! Your README is comprehensive and professional.'
              : overallScore >= 60
              ? '👍 Good job! Add more detail to boost your score.'
              : overallScore >= 40
              ? '📝 Fill in more fields to improve your README quality.'
              : '🚀 Start filling in your project details to get started!'}
          </p>
        </div>
      </div>
    </section>
  );
}

export default QualityScore;
