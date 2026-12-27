export default function HeroSection() {
  return (
    <section id="hero-section" className="mboot-hero" aria-labelledby="hero-heading">
      <div className="mboot-hero__photo" aria-hidden="true">
        <img
          id="hero-bg-photo"
          src="/figure/03761bc4132e9de0eda6d16754a72039.jpg"
          alt=""
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <div className="mboot-hero__scrim" aria-hidden="true"></div>

      <div className="mboot-container mboot-hero__layout">
        <div id="hero-copy-block" className="mboot-hero__copy">
          <h1 id="hero-heading" className="mboot-hero__title">
            <span data-i18n="hero_title_1">Your business,</span>{' '}
            <span data-i18n="hero_title_2">booted.</span>
          </h1>

          <p className="mboot-hero__statement" data-i18n="hero_sub">
            A business workspace with AI assistance grounded in your records. Your team stays in control of every important decision.
          </p>

          <div className="mboot-hero__actions">
            <button type="button" onClick={() => window.openModal('booking')} className="mboot-btn mboot-btn--mint">
              <span data-i18n="cta_primary">Book a free setup call</span>
            </button>
            <button type="button" onClick={() => window.openModal('demo')} className="mboot-btn mboot-btn--outline-dark">
              <i data-lucide="play" aria-hidden="true"></i>
              <span data-i18n="cta_secondary">Watch the 2-minute demo</span>
            </button>
          </div>

          <p className="mboot-hero__cohort" data-i18n="hero_pill">
            Now onboarding our first 10 founding businesses
          </p>
        </div>

        <div className="mboot-hero__stage">
          <div className="mboot-glass mboot-demo" aria-label="MBOOT Command Center workspace preview">
            {/* Application top chrome: workspace name, tenant context, vertical switcher & replay */}
            <div className="mboot-demo__topbar">
              <div className="mboot-demo__app-id">
                <span className="mboot-demo__app-name">MBOOT Command Center</span>
                <span className="mboot-demo__app-sep" aria-hidden="true">/</span>
                <span className="mboot-demo__context" id="hero-scenario-badge">Dhaka Café Counter</span>
              </div>
              <button type="button" onClick={() => window.resetHeroApproval()} className="mboot-demo__replay">
                <i data-lucide="rotate-ccw" aria-hidden="true"></i>
                <span data-i18n="hero_replay">Replay</span>
              </button>
            </div>

            {/* Integrated workspace vertical tab rail (no separate floating pill bar) */}
            <div id="verticals-anchor" className="mboot-demo__tabs" role="group" aria-label="Choose a business vertical">
              <button type="button" onClick={() => window.selectVertical('cafe')} id="hero-tab-cafe" className="hero-v-tab is-active" aria-pressed="true">
                <span data-i18n="v_cafe">Cafés</span>
              </button>
              <button type="button" onClick={() => window.selectVertical('restaurant')} id="hero-tab-restaurant" className="hero-v-tab" aria-pressed="false">
                <span data-i18n="v_restaurant">Restaurants</span>
              </button>
              <button type="button" onClick={() => window.selectVertical('travel')} id="hero-tab-travel" className="hero-v-tab" aria-pressed="false">
                <span data-i18n="v_travel">Travel</span>
              </button>
              <button type="button" onClick={() => window.selectVertical('retail')} id="hero-tab-retail" className="hero-v-tab" aria-pressed="false">
                <span data-i18n="v_retail">Retail</span>
              </button>
              <span className="mboot-demo__channel-meta" id="hero-cust-time">WhatsApp, Just now</span>
            </div>

            {/* Single smoked-glass application surface split by 1px hairline — zero nested card boxes */}
            <div id="hero-demo-workspace" className="mboot-demo__workspace">
              <section className="mboot-demo__col mboot-demo__col--thread" aria-label="Staff request and MBOOT Core response">
                <div className="mboot-demo__entry">
                  <div className="mboot-demo__entry-head">
                    <strong id="hero-cust-name">Counter Staff</strong>
                    <span className="mboot-demo__entry-role" data-i18n="hero_desk_request">Desk request</span>
                  </div>
                  <p className="mboot-demo__message" id="hero-cust-msg">
                    “Confirm the Iced Oat Latte price and stage today’s seasonal special update.”
                  </p>
                </div>

                <div className="mboot-demo__entry mboot-demo__entry--core">
                  <div className="mboot-demo__entry-head">
                    <span className="mboot-demo__core-id">
                      <span className="mboot-demo__core-seal" id="hero-agent-seal" aria-hidden="true">
                        <span id="hero-seal-dot" className="mboot-demo__core-dot"></span>
                        <i id="hero-seal-check" data-lucide="check" className="hidden"></i>
                      </span>
                      <strong>MBOOT Core</strong>
                    </span>
                    <span className="mboot-demo__core-status" id="hero-ring-status">Awaiting approval</span>
                  </div>
                  <p className="mboot-demo__message mboot-demo__message--reply" id="hero-bot-reply">
                    Iced Oat Latte is BDT 320 on your approved menu. I have prepared the seasonal price update for owner sign-off.
                  </p>
                  <div className="mboot-demo__source">
                    <span className="mboot-demo__source-label" data-i18n="hero_cited">Source</span>
                    <span id="hero-source-doc">Approved Café Menu</span>
                  </div>
                </div>
              </section>

              <section className="mboot-demo__col mboot-demo__col--approval" aria-labelledby="hero-approval-title">
                <div className="mboot-demo__approval-head">
                  <span className="mboot-demo__approval-label" data-i18n="card_approval_label">Owner Approval</span>
                  <span className="mboot-demo__status" id="hero-approval-badge">Pending sign-off</span>
                </div>

                <h2 className="mboot-demo__approval-title" id="hero-approval-title">Update Daily Menu Item</h2>
                <p className="mboot-demo__approval-desc" id="hero-approval-desc">
                  Review the prepared update before MBOOT Core writes it to your connected ERPNext item list.
                </p>

                <dl className="mboot-demo__ledger">
                  <div className="mboot-demo__ledger-row">
                    <dt id="hero-diff-label-1" data-i18n="hero_diff_before">Before</dt>
                    <dd id="hero-diff-old" className="num">BDT 320</dd>
                  </div>
                  <div className="mboot-demo__ledger-row">
                    <dt id="hero-diff-label-2" data-i18n="hero_diff_proposed">Proposed</dt>
                    <dd id="hero-diff-new" className="num">BDT 350 (Seasonal)</dd>
                  </div>
                  <div className="mboot-demo__ledger-row">
                    <dt data-i18n="hero_diff_record_label">Record</dt>
                    <dd id="hero-diff-record">ERPNext POS Item</dd>
                  </div>
                </dl>

                <div className="mboot-demo__action-area">
                  <button
                    type="button"
                    id="hero-sign-btn"
                    onClick={() => window.signHeroApproval()}
                    className="mboot-demo__approve-btn"
                  >
                    <span data-i18n="btn_tap_sign">Tap to Sign &amp; Approve</span>
                  </button>

                  <div id="hero-receipt-box" className="hidden mboot-demo__receipt">
                    <div className="mboot-demo__receipt-head">
                      <strong data-i18n="receipt_signed">Signed &amp; Approved</strong>
                      <time id="hero-receipt-time" className="num">16:43:08</time>
                    </div>
                    <p id="hero-receipt-note">
                      Approval recorded and synced with your ERPNext POS item list.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            <div className="mboot-demo__statusbar">
              <span data-i18n="hero_statusbar_core">MBOOT Core: context retrieval, policy check, owner approval gate</span>
              <span data-i18n="hero_statusbar_mode">Interactive workspace preview</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
