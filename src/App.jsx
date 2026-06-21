/**
 * App.jsx
 * Root application component.
 * Manages top-level state and orchestrates all child components.
 * Handles README generation with full error protection.
 */

import { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import ProjectForm from './components/ProjectForm.jsx';
import PackageAnalyzer from './components/PackageAnalyzer.jsx';
import ReadmePreview from './components/ReadmePreview.jsx';
import QualityScore from './components/QualityScore.jsx';
import ActionBar from './components/ActionBar.jsx';
import Footer from './components/Footer.jsx';
import { useFormState } from './hooks/useFormState.js';
import { generateReadme } from './utils/readmeGenerator.js';

function App() {
  const {
    formData,
    projectType,
    updateField,
    updateProjectType,
    clearForm,
    mergeFormData,
  } = useFormState();

  const [generatedReadme, setGeneratedReadme] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  /**
   * Generates the README from current form data.
   * Wrapped in try/catch to prevent any crashes.
   */
  const handleGenerate = useCallback(() => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const readme = generateReadme(formData, projectType);
      setGeneratedReadme(typeof readme === 'string' ? readme : '');
    } catch (err) {
      console.error('[App] README generation error:', err);
      setGeneratedReadme('# Error\n\nFailed to generate README. Please check your input and try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [formData, projectType, isGenerating]);

  /**
   * Clears the form AND resets the generated README
   */
  const handleClear = useCallback(() => {
    clearForm();
    setGeneratedReadme('');
  }, [clearForm]);

  /**
   * Handles auto-fill from package.json analyzer
   * @param {string} techStack
   */
  const handleAutoFill = useCallback((techStack) => {
    if (typeof techStack === 'string' && techStack.trim()) {
      updateField('techStack', techStack);
    }
  }, [updateField]);

  const hasContent = Boolean(generatedReadme && generatedReadme.trim());

  return (
    <div className="app-bg">
      {/* Site Header */}
      <Header />

      <main className="main-layout" id="main-content" role="main">
        <div className="container">

          {/* Hero Section */}
          <div className="hero">
            <div className="hero__tag" aria-label="Instant README generation">
              <span className="hero__tag-dot" aria-hidden="true" />
              Instant Professional README Generation
            </div>
            <h1 className="hero__title">
              Stop Writing{' '}
              <span className="text-gradient">Bad READMEs</span>
              <br />
              Start Shipping Great Docs
            </h1>
            <p className="hero__description">
              Fill in your project details once and get a beautifully formatted,
              professional README.md — ready to paste directly into GitHub.
            </p>
            <div className="hero__stats" aria-label="Tool statistics">
              <div className="hero__stat">
                <div className="hero__stat-number">10+</div>
                <div className="hero__stat-label">Project Types</div>
              </div>
              <div className="hero__stat-divider" aria-hidden="true" />
              <div className="hero__stat">
                <div className="hero__stat-number">0</div>
                <div className="hero__stat-label">API Keys Needed</div>
              </div>
              <div className="hero__stat-divider" aria-hidden="true" />
              <div className="hero__stat">
                <div className="hero__stat-number">100%</div>
                <div className="hero__stat-label">Free Forever</div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="main-grid">
            {/* Left Column: Form + Package Analyzer */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <ProjectForm
                formData={formData}
                projectType={projectType}
                onFieldChange={updateField}
                onProjectTypeChange={updateProjectType}
                onClear={handleClear}
                onGenerate={handleGenerate}
              />

              <PackageAnalyzer onAutoFill={handleAutoFill} />
            </div>

            {/* Right Column: Preview + Scores */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <ReadmePreview readme={generatedReadme} />
              <QualityScore formData={formData} />
            </div>
          </div>

          {/* Action Bar (sticky bottom) */}
          <ActionBar
            readme={generatedReadme}
            hasContent={hasContent}
          />

        </div>
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
}

export default App;
