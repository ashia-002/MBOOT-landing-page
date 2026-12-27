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
              <span data-i18n="cap_jump_a">MBOOT Platform</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('B')}>
              <span className="mboot-jump-code">B</span>
              <span data-i18n="cap_jump_b">Governance &amp; Approvals</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('C')}>
              <span className="mboot-jump-code">C</span>
              <span data-i18n="cap_jump_c">Command Center</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('D')}>
              <span className="mboot-jump-code">D</span>
              <span data-i18n="cap_jump_d">Business Knowledge</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('E')}>
              <span className="mboot-jump-code">E</span>
              <span data-i18n="cap_jump_e">ERPNext &amp; Operations</span>
            </button>
            <button type="button" className="mboot-jump-link" onClick={() => window.jumpToFeatureCard('F')}>
              <span className="mboot-jump-code">F</span>
              <span data-i18n="cap_jump_f">Business Website</span>
            </button>
          </nav>
        </header>

        <section className="mboot-capability-browser" aria-labelledby="capability-browser-title">
          <header className="mboot-capability-browser__heading">
            <div>
              <h2 id="capability-browser-title" data-i18n="cap_browser_title">Explore MBOOT</h2>
              <p data-i18n="cap_browser_sub">A closer look at the capabilities behind your business workspace.</p>
            </div>
            <div className="mboot-capability-browser__tools">
              <div className="mboot-filter-rail" id="feature-filter-pills" role="group" aria-label="Filter capability chapters">
                <button type="button" onClick={() => window.filterFeatures('all')} data-group="all" className="f-pill is-active" aria-pressed="true" data-i18n="cap_filter_all">
                  All capabilities
                </button>
                <button type="button" onClick={() => window.filterFeatures('platform')} data-group="platform" className="f-pill" aria-pressed="false" data-i18n="cap_filter_platform">
                  Platform &amp; governance
                </button>
                <button type="button" onClick={() => window.filterFeatures('office')} data-group="office" className="f-pill" aria-pressed="false" data-i18n="cap_filter_office">
                  Business workspace
                </button>
              </div>
              <label className="mboot-capability-search">
                <i data-lucide="search" aria-hidden="true"></i>
                <span className="visually-hidden" data-i18n="cap_search_label">Search MBOOT capabilities</span>
                <input
                  id="feature-search-input"
                  type="search"
                  onInput={(event) => window.searchFeatures(event.target.value)}
                  placeholder="Search capabilities, travel..."
                  data-i18n-placeholder="cap_search_placeholder"
                />
              </label>
              <button type="button" onClick={() => window.toggleFlipAllCards()} id="btn-flip-all" className="mboot-flip-all" data-i18n="cap_expand_all">
                Expand all
              </button>
            </div>
          </header>

          <div id="features-inventory-grid" className="capability-chapters"></div>

          <div id="features-empty-state" className="hidden mboot-capabilities__empty">
            <p data-i18n="cap_empty_title">No matching capabilities found</p>
            <p data-i18n="cap_empty_sub">Try clearing your search or viewing all capabilities.</p>
            <button type="button" onClick={() => window.resetFeatureFilters()} className="mboot-btn mboot-btn--primary mboot-btn--sm" data-i18n="cap_reset_filters">
              Reset filters
            </button>
          </div>
        </section>

        <div className="mboot-capabilities__close">
          <div>
            <h2 data-i18n="cap_close_title">Want to see how MBOOT fits your business?</h2>
            <p data-i18n="cap_close_desc">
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
