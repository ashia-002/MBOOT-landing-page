export default function LandingHeader() {
  return (
    <header id="site-header" className="mboot-site-header">
      <nav className="mboot-site-nav" aria-label="Main navigation">
        <button
          type="button"
          onClick={() => window.switchView('overview')}
          className="mboot-nav-brand"
          aria-label="MBOOT Home"
        >
          <span className="mboot-nav-wordmark">
            <span>MB</span>
            <span className="mboot-nav-mark" aria-hidden="true"><i /></span>
            <span>OT</span>
          </span>
          <span className="mboot-nav-tagline" data-i18n="nav_tagline">Business operating environment</span>
        </button>

        <div className="mboot-nav-views" role="group" aria-label="Product views">
          <button
            type="button"
            id="nav-view-overview"
            onClick={() => window.switchView('overview')}
            className="mboot-nav-view-btn is-active"
            aria-current="page"
          >
            <span data-i18n="nav_overview">Overview</span>
          </button>
          <button
            type="button"
            id="nav-view-features"
            onClick={() => window.switchView('features')}
            className="mboot-nav-view-btn"
          >
            <span data-i18n="nav_all_features">Explore capabilities</span>
          </button>
        </div>

        <div className="mboot-nav-destinations" aria-label="Page sections">
          <button type="button" className="mboot-nav-link" onClick={() => window.navigateToSection('how-it-works')} data-i18n="nav_how">How it works</button>
          <button type="button" className="mboot-nav-link" onClick={() => window.navigateToSection('modules')} data-i18n="nav_workspace">Workspace</button>
          <button type="button" className="mboot-nav-link" onClick={() => window.navigateToSection('security')} data-i18n="nav_control">Control</button>
          <button type="button" className="mboot-nav-link" onClick={() => window.navigateToSection('faq')} data-i18n="nav_pilot_faq">Pilot &amp; FAQ</button>
        </div>

        <div className="mboot-nav-tools">
          <div className="mboot-locale-switch" role="group" aria-label="Language switcher">
            <button type="button" id="btn-lang-en" onClick={() => window.setLanguage('en')} className="mboot-locale-btn is-active" aria-pressed="true">EN</button>
            <button type="button" id="btn-lang-bn" onClick={() => window.setLanguage('bn')} className="mboot-locale-btn" aria-pressed="false">বাংলা</button>
          </div>
          <button type="button" onClick={() => window.openModal('booking')} className="mboot-btn mboot-btn--outline-dark mboot-btn--sm mboot-nav-cta">
            <span data-i18n="cta_primary">Book a free setup call</span>
          </button>
          <details className="mboot-mobile-menu">
            <summary>
              <span data-i18n="nav_menu">Menu</span>
              <i data-lucide="chevron-down" aria-hidden="true"></i>
            </summary>
            <div className="mboot-mobile-menu__panel">
              <button
                type="button"
                className="mboot-mobile-menu__item"
                onClick={(event) => {
                  window.navigateToSection('how-it-works');
                  event.currentTarget.closest('details').open = false;
                }}
                data-i18n="nav_how"
              >
                How it works
              </button>
              <button
                type="button"
                className="mboot-mobile-menu__item"
                onClick={(event) => {
                  window.navigateToSection('modules');
                  event.currentTarget.closest('details').open = false;
                }}
                data-i18n="nav_workspace"
              >
                Workspace
              </button>
              <button
                type="button"
                className="mboot-mobile-menu__item"
                onClick={(event) => {
                  window.navigateToSection('security');
                  event.currentTarget.closest('details').open = false;
                }}
                data-i18n="nav_control"
              >
                Control
              </button>
              <button
                type="button"
                className="mboot-mobile-menu__item"
                onClick={(event) => {
                  window.navigateToSection('faq');
                  event.currentTarget.closest('details').open = false;
                }}
                data-i18n="nav_pilot_faq"
              >
                Pilot &amp; FAQ
              </button>
              <span className="mboot-mobile-menu__divider" aria-hidden="true"></span>
              <button
                type="button"
                className="mboot-mobile-menu__item mboot-mobile-menu__booking"
                onClick={(event) => {
                  window.openModal('booking');
                  event.currentTarget.closest('details').open = false;
                }}
                data-i18n="cta_primary"
              >
                Book a free setup call
              </button>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
