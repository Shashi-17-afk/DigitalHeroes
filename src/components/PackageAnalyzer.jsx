/**
 * PackageAnalyzer.jsx
 * Allows users to paste package.json content for auto-detection
 * of tech stack. Handles all invalid input gracefully.
 */

import { useState, useCallback } from 'react';
import { analyzePackageJson, getCategoryLabel } from '../utils/packageAnalyzer.js';

/**
 * @param {{
 *   onAutoFill: (techStack: string) => void,
 * }} props
 */
function PackageAnalyzer({ onAutoFill }) {
  const [jsonInput, setJsonInput] = useState('');
  const [result, setResult] = useState(null); // { detected, techStack, error, packageName, version }
  const [autoFilled, setAutoFilled] = useState(false);

  const handleInputChange = useCallback((e) => {
    const value = e && e.target ? e.target.value : '';
    setJsonInput(value);
    setAutoFilled(false);

    if (!value.trim()) {
      setResult(null);
      return;
    }

    // Analyze on every change — pure function, safe
    const analysis = analyzePackageJson(value);
    setResult(analysis);
  }, []);

  const handleAutoFill = useCallback(() => {
    if (!result || !result.techStack) return;
    onAutoFill(result.techStack);
    setAutoFilled(true);
  }, [result, onAutoFill]);

  const handleClear = useCallback(() => {
    setJsonInput('');
    setResult(null);
    setAutoFilled(false);
  }, []);

  // Group detected libs by category for display
  const groupedDetected = result && result.detected
    ? result.detected.reduce((acc, item) => {
        const cat = item.category || 'other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(item);
        return acc;
      }, {})
    : {};

  return (
    <section className="card" aria-label="Package.json Analyzer">
      <div className="card__header">
        <div className="card__header-left">
          <div className="card__icon card__icon--amber" aria-hidden="true">📦</div>
          <div>
            <h2 className="card__title">Package.json Analyzer</h2>
            <p className="card__subtitle">Auto-detect your tech stack</p>
          </div>
        </div>
        {jsonInput && (
          <button
            id="pkg-analyzer-clear-btn"
            className="btn btn--ghost btn--sm"
            onClick={handleClear}
            type="button"
            aria-label="Clear package.json input"
          >
            ✕ Clear
          </button>
        )}
      </div>

      <div className="card__body">
        <div className="form__group">
          <label htmlFor="packageJsonInput" className="form__label">
            Paste your package.json content
          </label>
          <textarea
            id="packageJsonInput"
            className="form__textarea form__textarea--code"
            placeholder={`{\n  "name": "my-app",\n  "dependencies": {\n    "react": "^18.0.0",\n    "express": "^4.18.0"\n  }\n}`}
            value={jsonInput}
            onChange={handleInputChange}
            rows={7}
            spellCheck={false}
            aria-describedby="packageJson-hint"
            aria-label="Package.json content input"
          />
          <span id="packageJson-hint" className="form__hint">
            Paste the full contents of your project's package.json file. Invalid JSON will show an error.
          </span>
        </div>

        {/* Error state */}
        {result && result.error && (
          <div className="analyzer__error" role="alert" aria-live="polite">
            <span aria-hidden="true">⚠️</span>
            <span>{result.error}</span>
          </div>
        )}

        {/* Package info (name + version) */}
        {result && !result.error && (result.packageName || result.version) && (
          <div className="analyzer__package-info" aria-label="Detected package info">
            {result.packageName && (
              <span>📦 Name: <strong>{result.packageName}</strong></span>
            )}
            {result.version && (
              <span>🏷️ Version: <strong>{result.version}</strong></span>
            )}
          </div>
        )}

        {/* Detected libraries */}
        {result && !result.error && result.detected && result.detected.length > 0 && (
          <div className="analyzer__detected" role="region" aria-label="Detected libraries">
            <div className="analyzer__detected-header">
              <span className="analyzer__detected-title">Detected Libraries</span>
              <span
                className="analyzer__detected-count"
                aria-label={`${result.detected.length} libraries detected`}
              >
                {result.detected.length} found
              </span>
            </div>

            <div className="analyzer__tags">
              {result.detected.map((item, idx) => (
                <span
                  key={`${item.label}-${idx}`}
                  className={`analyzer__tag analyzer__tag--${item.category}`}
                  title={getCategoryLabel(item.category)}
                  aria-label={`${item.label} (${getCategoryLabel(item.category)})`}
                >
                  {item.label}
                </span>
              ))}
            </div>

            {/* Auto-fill action */}
            {!autoFilled ? (
              <div className="analyzer__autofill">
                <span className="analyzer__autofill-text">
                  ✅ Ready to populate your tech stack field
                </span>
                <button
                  id="pkg-analyzer-autofill-btn"
                  className="btn btn--primary btn--sm"
                  onClick={handleAutoFill}
                  type="button"
                  aria-label="Auto-fill tech stack field with detected libraries"
                >
                  Auto-fill Tech Stack
                </button>
              </div>
            ) : (
              <div className="analyzer__autofill" role="status" aria-live="polite">
                <span className="analyzer__autofill-text">
                  ✅ Tech Stack field has been populated!
                </span>
              </div>
            )}
          </div>
        )}

        {/* Empty result — valid JSON but no deps found */}
        {result && !result.error && result.detected && result.detected.length === 0 && jsonInput.trim() && (
          <div
            style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--color-warning-light)',
              border: '1px solid rgba(245, 158, 11, 0.2)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-warning)',
            }}
            role="status"
            aria-live="polite"
          >
            ⚠️ Valid JSON parsed, but no recognizable libraries found in dependencies.
          </div>
        )}
      </div>
    </section>
  );
}

export default PackageAnalyzer;
