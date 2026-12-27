export default function SetupSection() {
  return (
    <section className="mboot-section mboot-section--well mboot-setup" aria-labelledby="setup-title">
      <div className="mboot-container mboot-setup__layout">
        <div className="mboot-setup__story">
          <h2 id="setup-title" className="mboot-heading-lg" data-i18n="sec7_title">
            Start with your business information
          </h2>
          <p className="mboot-lead" data-i18n="sec7_sub">
            Share a menu, price list or policy. Together, we organize your source of truth and configure your workspace around how you operate.
          </p>

          <ol className="mboot-setup__steps">
            <li>
              <span className="mboot-setup__step-num num">01</span>
              <div>
                <strong data-i18n="sec7_step1_title">Share what you use</strong>
                <p data-i18n="sec7_step1_desc">Menu, price list or policy</p>
              </div>
            </li>
            <li>
              <span className="mboot-setup__step-num num">02</span>
              <div>
                <strong data-i18n="sec7_step2_title">Review it together</strong>
                <p data-i18n="sec7_step2_desc">Agree on the source of truth</p>
              </div>
            </li>
            <li>
              <span className="mboot-setup__step-num num">03</span>
              <div>
                <strong data-i18n="sec7_step3_title">Launch your workspace</strong>
                <p data-i18n="sec7_step3_desc">Go live with verified records</p>
              </div>
            </li>
          </ol>

          <button type="button" onClick={() => window.openModal('booking')} className="mboot-text-action">
            <span data-i18n="cta_primary">Book a free setup call</span>
          </button>
        </div>

        <div className="mboot-setup__well">
          <section className="mboot-source-review" aria-labelledby="source-review-title">
            <div className="mboot-source-review__header">
              <div>
                <h3 id="source-review-title">Cappuccino</h3>
                <p className="mboot-source-review__label" data-i18n="sec7_demo_business">
                  North End Café, Menu
                </p>
              </div>
              <span id="conflict-status-flag" className="mboot-source-review__flag">
                <i id="conflict-icon-warn" data-lucide="triangle-alert" aria-hidden="true"></i>
                <i id="conflict-icon-ok" data-lucide="check" className="hidden" aria-hidden="true"></i>
                <span id="conflict-status-text" data-i18n="sec7_demo_flag">Price differs</span>
              </span>
            </div>

            <p className="mboot-source-review__prompt" data-i18n="sec7_demo_prompt">
              Choose the source of truth for your workspace:
            </p>

            <div className="mboot-source-review__choices" role="group" aria-label="Choose source of truth">
              <button
                type="button"
                onClick={() => window.resolveConflict('A')}
                id="conflict-opt-a"
                className="mboot-source-choice is-selected"
                aria-pressed="true"
              >
                <span className="mboot-source-choice__top">
                  <strong data-i18n="sec7_demo_source_a">Approved menu</strong>
                  <i data-lucide="check" className="mboot-source-choice__check" aria-hidden="true"></i>
                </span>
                <span className="mboot-source-choice__price num">BDT 320</span>
              </button>

              <button
                type="button"
                onClick={() => window.resolveConflict('B')}
                id="conflict-opt-b"
                className="mboot-source-choice"
                aria-pressed="false"
              >
                <span className="mboot-source-choice__top">
                  <strong data-i18n="sec7_demo_source_b">Onboarding notes</strong>
                  <i data-lucide="check" className="mboot-source-choice__check" aria-hidden="true"></i>
                </span>
                <span className="mboot-source-choice__price num">BDT 300</span>
              </button>
            </div>

            <p id="conflict-status-note" className="mboot-source-review__note" data-i18n="setup_example_qualifier" aria-live="polite">
              Your team confirms the authoritative price and policy before MBOOT uses it across daily workflows.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
