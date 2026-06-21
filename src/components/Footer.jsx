/**
 * Footer.jsx
 * Site footer with:
 * - Brand description
 * - Author information (Shashi Shanthan + email)
 * - "Built for Digital Heroes" button linking to digitalheroesco.com
 * - Copyright notice
 */

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer" role="contentinfo" aria-label="Site footer">
      <div className="container">
        {/* Top grid: Brand + Author */}
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__brand-logo">
              <div className="footer__brand-icon" aria-hidden="true">&lt;/&gt;</div>
              <span className="footer__brand-name">AI README Pro</span>
            </div>
            <p className="footer__brand-desc">
              A free, open-source tool that helps developers create professional, high-quality README files for their GitHub projects — no sign-up, no API keys required.
            </p>
          </div>

          {/* Author Info */}
          <div className="footer__author" role="region" aria-label="Author information">
            <span className="footer__author-label">Made by</span>
            <span className="footer__author-name" aria-label="Author: Shashi Shanthan">
              Shashi Shanthan
            </span>
            <a
              href="mailto:shashishanthan2706@gmail.com"
              className="footer__author-email"
              aria-label="Email Shashi Shanthan"
            >
              shashishanthan2706@gmail.com
            </a>
          </div>
        </div>

        <hr className="footer__divider" aria-hidden="true" />

        {/* Bottom: Copyright + Digital Heroes button */}
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {CURRENT_YEAR} AI README Pro. Built with ❤️ for developers everywhere.
          </p>

          {/* Digital Heroes Button — EXACT TEXT REQUIRED */}
          <div className="footer__digital-heroes">
            <a
              id="digital-heroes-btn"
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
      </div>
    </footer>
  );
}

export default Footer;
