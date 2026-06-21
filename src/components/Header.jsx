/**
 * Header.jsx
 * Sticky top navigation header with logo, title, and badge.
 */

function Header() {
  return (
    <header className="header" role="banner">
      <div className="container">
        <div className="header__inner">
          {/* Logo + Brand */}
          <a href="/" className="header__logo" aria-label="AI README Pro - Home">
            <div className="header__logo-icon" aria-hidden="true">
              &lt;/&gt;
            </div>
            <div className="header__brand">
              <span className="header__title">AI README Pro</span>
              <span className="header__subtitle">Professional README Generator</span>
            </div>
          </a>

          {/* Digital Heroes Button */}
          <a
            id="digital-heroes-header-btn"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn--digital-heroes"
            aria-label="Built for Digital Heroes - Visit digitalheroesco.com"
          >
            <span aria-hidden="true">🦸</span>
            Built for Digital Heroes
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
