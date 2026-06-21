/**
 * ProjectForm.jsx
 * The main input form for all project information.
 * Fully controlled with defensive rendering on all fields.
 */

const PROJECT_TYPES = [
  'React',
  'Vite',
  'MERN',
  'Next.js',
  'Node.js',
  'Python',
  'Java',
  'Spring Boot',
  'Full Stack',
  'Other',
];

const LICENSE_OPTIONS = ['MIT', 'Apache', 'GPL', 'BSD', 'ISC', 'None'];

/**
 * @param {{
 *   formData: Object,
 *   projectType: string,
 *   onFieldChange: (field: string, value: string) => void,
 *   onProjectTypeChange: (type: string) => void,
 *   onClear: () => void,
 *   onGenerate: () => void,
 * }} props
 */
function ProjectForm({
  formData,
  projectType,
  onFieldChange,
  onProjectTypeChange,
  onClear,
  onGenerate,
}) {
  // Safe handler — always produces a string, never crashes on undefined
  const handleChange = (field) => (e) => {
    const val = e && e.target ? e.target.value : '';
    onFieldChange(field, val);
  };

  return (
    <section className="card" aria-label="Project Information Form">
      {/* Card Header */}
      <div className="card__header">
        <div className="card__header-left">
          <div className="card__icon card__icon--indigo" aria-hidden="true">📋</div>
          <div>
            <h2 className="card__title">Project Information</h2>
            <p className="card__subtitle">Fill in your project details below</p>
          </div>
        </div>
      </div>

      {/* Form Body */}
      <div className="card__body">
        <form
          className="form"
          onSubmit={(e) => e.preventDefault()}
          noValidate
          aria-label="README project details form"
        >
          {/* Row 1: Project Name + Project Type */}
          <div className="form__row">
            <div className="form__group">
              <label htmlFor="projectName" className="form__label">
                Project Name
                <span className="form__label-required" aria-label="required">*</span>
              </label>
              <input
                id="projectName"
                type="text"
                className="form__input"
                placeholder="e.g. My Awesome App"
                value={formData.projectName || ''}
                onChange={handleChange('projectName')}
                maxLength={120}
                autoComplete="off"
                aria-required="true"
                aria-describedby="projectName-hint"
              />
              <span id="projectName-hint" className="form__hint">
                The title that will appear at the top of your README
              </span>
            </div>

            <div className="form__group">
              <label htmlFor="projectType" className="form__label">
                Project Type
                <span className="form__label-required" aria-label="required">*</span>
              </label>
              <select
                id="projectType"
                className="form__select"
                value={projectType || 'React'}
                onChange={(e) => onProjectTypeChange(e.target.value)}
                aria-required="true"
              >
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <span className="form__hint">
                Determines folder structure and prerequisites
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="form__group">
            <label htmlFor="description" className="form__label">
              Project Description
              <span className="form__label-required" aria-label="required">*</span>
            </label>
            <textarea
              id="description"
              className="form__textarea"
              placeholder="e.g. A full-stack task management app built with React and Node.js that helps teams track project progress in real-time."
              value={formData.description || ''}
              onChange={handleChange('description')}
              rows={3}
              maxLength={2000}
              aria-required="true"
              aria-describedby="description-hint"
            />
            <span id="description-hint" className="form__hint">
              A clear, compelling description of what your project does (aim for 10+ words)
            </span>
          </div>

          {/* Tech Stack */}
          <div className="form__group">
            <label htmlFor="techStack" className="form__label">
              Tech Stack
            </label>
            <textarea
              id="techStack"
              className="form__textarea"
              placeholder="e.g. React, Node.js, MongoDB, Express, Tailwind CSS, JWT"
              value={formData.techStack || ''}
              onChange={handleChange('techStack')}
              rows={2}
              maxLength={1000}
              aria-describedby="techStack-hint"
            />
            <span id="techStack-hint" className="form__hint">
              Comma-separated list of technologies (or use the Package.json Analyzer below)
            </span>
          </div>

          {/* Features */}
          <div className="form__group">
            <label htmlFor="features" className="form__label">
              Key Features
            </label>
            <textarea
              id="features"
              className="form__textarea"
              placeholder="e.g. User authentication and authorization&#10;Real-time dashboard&#10;REST API with rate limiting&#10;Responsive mobile-first design"
              value={formData.features || ''}
              onChange={handleChange('features')}
              rows={4}
              maxLength={3000}
              aria-describedby="features-hint"
            />
            <span id="features-hint" className="form__hint">
              One feature per line, or comma-separated (aim for 3–6 features)
            </span>
          </div>

          {/* Row 2: Install Command + License */}
          <div className="form__row">
            <div className="form__group">
              <label htmlFor="installCommand" className="form__label">
                Install Command
              </label>
              <input
                id="installCommand"
                type="text"
                className="form__input"
                placeholder="npm install"
                value={formData.installCommand || ''}
                onChange={handleChange('installCommand')}
                maxLength={200}
                autoComplete="off"
                aria-describedby="installCommand-hint"
              />
              <span id="installCommand-hint" className="form__hint">
                Command to install dependencies
              </span>
            </div>

            <div className="form__group">
              <label htmlFor="license" className="form__label">
                License
              </label>
              <select
                id="license"
                className="form__select"
                value={formData.license || 'MIT'}
                onChange={handleChange('license')}
              >
                {LICENSE_OPTIONS.map((lic) => (
                  <option key={lic} value={lic}>
                    {lic}
                  </option>
                ))}
              </select>
              <span className="form__hint">
                Project license type
              </span>
            </div>
          </div>

          {/* Usage Instructions */}
          <div className="form__group">
            <label htmlFor="usageInstructions" className="form__label">
              Usage Instructions
            </label>
            <textarea
              id="usageInstructions"
              className="form__textarea"
              placeholder="e.g. npm run dev&#10;# Open http://localhost:3000&#10;# Login with admin / admin123"
              value={formData.usageInstructions || ''}
              onChange={handleChange('usageInstructions')}
              rows={3}
              maxLength={3000}
              aria-describedby="usageInstructions-hint"
            />
            <span id="usageInstructions-hint" className="form__hint">
              Commands or steps to run and use the project after installing
            </span>
          </div>

          {/* Row 3: Author + GitHub URL */}
          <div className="form__row">
            <div className="form__group">
              <label htmlFor="authorName" className="form__label">
                Author Name
              </label>
              <input
                id="authorName"
                type="text"
                className="form__input"
                placeholder="e.g. Jane Doe"
                value={formData.authorName || ''}
                onChange={handleChange('authorName')}
                maxLength={100}
                autoComplete="name"
                aria-describedby="authorName-hint"
              />
              <span id="authorName-hint" className="form__hint">
                Your name or organization
              </span>
            </div>

            <div className="form__group">
              <label htmlFor="githubUrl" className="form__label">
                GitHub Repository URL
              </label>
              <input
                id="githubUrl"
                type="url"
                className="form__input"
                placeholder="https://github.com/username/repo"
                value={formData.githubUrl || ''}
                onChange={handleChange('githubUrl')}
                maxLength={300}
                autoComplete="url"
                aria-describedby="githubUrl-hint"
              />
              <span id="githubUrl-hint" className="form__hint">
                Full URL to your GitHub repository
              </span>
            </div>
          </div>

          {/* Tips */}
          <div className="tips-panel">
            <p className="tips-panel__title">💡 Pro Tips</p>
            <ul className="tips-panel__list">
              <li className="tips-panel__item">More detail = higher quality score and better README</li>
              <li className="tips-panel__item">Use the Package.json Analyzer to auto-detect your tech stack</li>
              <li className="tips-panel__item">List 4–6 features for the best documentation score</li>
            </ul>
          </div>
        </form>
      </div>

      {/* Generate / Clear Actions */}
      <div className="generate-area">
        <button
          id="generate-readme-btn"
          className="btn btn--primary btn--lg"
          onClick={onGenerate}
          type="button"
          aria-label="Generate README markdown"
        >
          ✨ Generate README
        </button>
        <button
          id="clear-form-btn"
          className="btn btn--danger"
          onClick={onClear}
          type="button"
          aria-label="Clear all form fields"
        >
          🗑️ Clear Form
        </button>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginLeft: 'auto' }}>
          All fields are optional — generate at any time
        </p>
      </div>
    </section>
  );
}

export default ProjectForm;
