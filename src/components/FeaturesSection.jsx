export default function FeaturesSection() {
  return (
    <section id="view-features" className="mboot-capabilities hidden" aria-labelledby="capabilities-title">
      <div className="mboot-container">
        <div className="mboot-capabilities__topbar">
          <button type="button" onClick={() => window.switchView('overview')} className="mboot-text-action">
            <i data-lucide="arrow-left" aria-hidden="true"></i>
            <span data-i18n="cap_back">Back to Overview</span>
          </button>
        </div>

        <header className="mboot-capabilities__hero">
          <div className="mboot-capabilities__hero-copy">
            <h1 id="capabilities-title" data-i18n="cap_title">Inside the MBOOT platform</h1>
            <p className="mboot-lead" data-i18n="cap_lead">
              Six connected areas bringing together your multi-tenant workspace, governance, staff tools, business knowledge, back-office operations, and public web presence.
            </p>
          </div>

          <nav className="mboot-capability-jumps" aria-label="Jump to a capability area">
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('A')}>
              <span className="mboot-jump-code">A</span>
              <span>MBOOT Platform</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('B')}>
              <span className="mboot-jump-code">B</span>
              <span>Governance &amp; Approvals</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('C')}>
              <span className="mboot-jump-code">C</span>
              <span>Command Center</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('D')}>
              <span className="mboot-jump-code">D</span>
              <span>Business Knowledge</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('E')}>
              <span className="mboot-jump-code">E</span>
              <span>ERPNext &amp; Operations</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('F')}>
              <span className="mboot-jump-code">F</span>
              <span>Business Website</span>
            </button>
          </nav>
        </header>

        <section className="mboot-capability-browser" aria-labelledby="capability-browser-title">
          <header className="mboot-capability-browser__heading">
            <div>
              <h2 id="capability-browser-title">Explore MBOOT</h2>
              <p>A closer look at the capabilities behind your business workspace.</p>
            </div>
            <div className="mboot-capability-browser__tools">
              <div className="mboot-filter-rail" id="feature-filter-pills" role="group" aria-label="Filter capability chapters">
                <button type="button" onClick={() => window.filterFeatures('all')} data-group="all" className="f-pill is-active" aria-pressed="true">
                  All capabilities
                </button>
                <button type="button" onClick={() => window.filterFeatures('platform')} data-group="platform" className="f-pill" aria-pressed="false">
                  Platform &amp; governance
                </button>
                <button type="button" onClick={() => window.filterFeatures('office')} data-group="office" className="f-pill" aria-pressed="false">
                  Business workspace
                </button>
              </div>
              <label className="mboot-capability-search">
                <i data-lucide="search" aria-hidden="true"></i>
                <span className="visually-hidden">Search MBOOT capabilities</span>
                <input
                  id="feature-search-input"
                  type="search"
                  onInput={(event) => window.searchFeatures(event.target.value)}
                  placeholder="Search capabilities, travel..."
                />
              </label>
              <button type="button" onClick={() => window.toggleFlipAllCards()} id="btn-flip-all" className="mboot-flip-all">
                Expand all
              </button>
            </div>
          </header>

          <div id="features-inventory-grid" className="capability-chapters"></div>

          <div id="features-empty-state" className="hidden mboot-capabilities__empty">
            <p>No matching capabilities found</p>
            <p>Try clearing your search or viewing all capabilities.</p>
            <button type="button" onClick={() => window.resetFeatureFilters()} className="mboot-btn mboot-btn--primary mboot-btn--sm">
              Reset filters
            </button>
          </div>
        </section>

        <div className="mboot-capabilities__close">
          <div>
            <h2>Want to see how MBOOT fits your business?</h2>
            <p>
              We configure the workspace around your business and onboard using your menus, price lists, policies, or brochures.
            </p>
          </div>
          <button type="button" onClick={() => window.openModal('booking')} className="mboot-btn mboot-btn--mint">
            <span data-i18n="cta_primary">Book a free setup call</span>
          </button>
        </div>
      </div>
    </section>
  );
}
