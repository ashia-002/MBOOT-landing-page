export default function FaqSection() {
  return (
    <section id="faq" className="mboot-section mboot-section--paper mboot-faq" aria-labelledby="faq-title">
      <div className="mboot-container">
        <div className="mboot-pilot-banner">
          <div className="mboot-pilot-banner__copy">
            <span className="mboot-pilot-banner__tag" data-i18n="faq_pilot_label">
              Founding onboarding, limited to 10 businesses
            </span>
            <h2 id="faq-title" data-i18n="sec12_title">
              Launch your MBOOT workspace
            </h2>
            <p data-i18n="sec12_sub">
              We configure your workspace hands-on using your menus, price lists, policies, and connected business applications.
            </p>
          </div>
          <div className="mboot-pilot-banner__actions">
            <button type="button" onClick={() => window.openModal('booking')} className="mboot-btn mboot-btn--mint">
              <span data-i18n="cta_primary">Book a free setup call</span>
            </button>
          </div>
        </div>

        <div className="mboot-faq__questions">
          <div className="mboot-faq__questions-heading">
            <h3 data-i18n="faq_heading">Common questions from owners</h3>
          </div>

          <div className="mboot-faq__list" id="faq-list">
            <article className="mboot-faq__item">
              <button
                type="button"
                className="mboot-faq__trigger"
                onClick={() => window.toggleFaq(1)}
                aria-controls="faq-ans-1"
                aria-expanded="false"
              >
                <span data-i18n="faq1_q">How do we start, and can we enable only the modules we need?</span>
                <span className="mboot-faq__icon" id="faq-icon-1" aria-hidden="true">
                  <i data-lucide="plus"></i>
                </span>
              </button>
              <div id="faq-ans-1" className="mboot-faq__drawer">
                <div className="mboot-faq__drawer-inner">
                  <p className="mboot-faq__answer" data-i18n="faq1_a">
                    Yes. MBOOT is modular by design. You can begin with the Command Center, business knowledge, and ERPNext workflows your team uses every day, then add additional channels and modules whenever you are ready.
                  </p>
                </div>
              </div>
            </article>

            <article className="mboot-faq__item">
              <button
                type="button"
                className="mboot-faq__trigger"
                onClick={() => window.toggleFaq(2)}
                aria-controls="faq-ans-2"
                aria-expanded="false"
              >
                <span data-i18n="faq2_q">Can the AI change business records or issue refunds by itself?</span>
                <span className="mboot-faq__icon" id="faq-icon-2" aria-hidden="true">
                  <i data-lucide="plus"></i>
                </span>
              </button>
              <div id="faq-ans-2" className="mboot-faq__drawer">
                <div className="mboot-faq__drawer-inner">
                  <p className="mboot-faq__answer" data-i18n="faq2_a">
                    No. MBOOT Core prepares proposed replies and record changes, then holds sensitive updates in your Approvals queue until an authorized person signs off.
                  </p>
                </div>
              </div>
            </article>

            <article className="mboot-faq__item">
              <button
                type="button"
                className="mboot-faq__trigger"
                onClick={() => window.toggleFaq(3)}
                aria-controls="faq-ans-3"
                aria-expanded="false"
              >
                <span data-i18n="faq3_q">Does MBOOT support Bangla, English, and local currency?</span>
                <span className="mboot-faq__icon" id="faq-icon-3" aria-hidden="true">
                  <i data-lucide="plus"></i>
                </span>
              </button>
              <div id="faq-ans-3" className="mboot-faq__drawer">
                <div className="mboot-faq__drawer-inner">
                  <p className="mboot-faq__answer" data-i18n="faq3_a">
                    Yes. Your workspace supports Bangla and English alongside BDT (৳) or your local currency, shift-based operating hours, and daily opening/closing reconciliation.
                  </p>
                </div>
              </div>
            </article>

            <article className="mboot-faq__item">
              <button
                type="button"
                className="mboot-faq__trigger"
                onClick={() => window.toggleFaq(4)}
                aria-controls="faq-ans-4"
                aria-expanded="false"
              >
                <span data-i18n="faq4_q">How does MBOOT connect with ERPNext and our channels?</span>
                <span className="mboot-faq__icon" id="faq-icon-4" aria-hidden="true">
                  <i data-lucide="plus"></i>
                </span>
              </button>
              <div id="faq-ans-4" className="mboot-faq__drawer">
                <div className="mboot-faq__drawer-inner">
                  <p className="mboot-faq__answer" data-i18n="faq4_a">
                    MBOOT connects directly to your ERPNext back office and business communication channels while keeping every external system under your own account ownership and tenant isolation.
                  </p>
                </div>
              </div>
            </article>

            <article className="mboot-faq__item">
              <button
                type="button"
                className="mboot-faq__trigger"
                onClick={() => window.toggleFaq(5)}
                aria-controls="faq-ans-5"
                aria-expanded="false"
              >
                <span data-i18n="faq5_q">How long does onboarding take with our menus or price lists?</span>
                <span className="mboot-faq__icon" id="faq-icon-5" aria-hidden="true">
                  <i data-lucide="plus"></i>
                </span>
              </button>
              <div id="faq-ans-5" className="mboot-faq__drawer">
                <div className="mboot-faq__drawer-inner">
                  <p className="mboot-faq__answer" data-i18n="faq5_a">
                    Book a free setup call and share your existing menus, brochures, price lists, or policies. We review them together, confirm your authoritative sources, and get your team running hands-on.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
