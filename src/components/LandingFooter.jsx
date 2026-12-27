export default function LandingFooter() {
  return (
    <footer className="mboot-footer">
      <div className="mboot-container mboot-footer__inner">
        <div className="mboot-footer__brand">
          <span className="mboot-footer__wordmark">
            <span>MB</span>
            <span className="mboot-footer__dot" aria-hidden="true"></span>
            <span>OT</span>
          </span>
          <span data-i18n="footer_tagline">Your business, booted.</span>
        </div>

        <nav className="mboot-footer__links" aria-label="Footer navigation">
          <button type="button" onClick={() => window.switchView('overview')} className="mboot-footer__link" data-i18n="nav_overview">
            Overview
          </button>
          <button type="button" onClick={() => window.switchView('features')} className="mboot-footer__link" data-i18n="nav_all_features">
            Explore capabilities
          </button>
          <button type="button" onClick={() => window.navigateToSection('security')} className="mboot-footer__link" data-i18n="footer_control">
            Control &amp; Trust
          </button>
          <button type="button" onClick={() => window.openModal('booking')} className="mboot-footer__link mboot-footer__link--cta" data-i18n="cta_primary">
            Book a free setup call
          </button>
        </nav>
      </div>
    </footer>
  );
}
