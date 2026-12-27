export default function FounderSection() {
  return (
    <section className="mboot-section mboot-section--well mboot-founder" aria-labelledby="founder-title">
      <div className="mboot-container mboot-founder__layout">
        <div className="mboot-founder__mark" aria-hidden="true">
          <span className="mboot-founder__monogram">MB<span></span>OT</span>
          <span className="mboot-founder__place">Dhaka</span>
        </div>

        <div className="mboot-founder__story">
          <h2 id="founder-title" data-i18n="sec11_title">Hi, I’m Quazi.</h2>
          <p className="mboot-founder__lead" data-i18n="sec11_p1">
            I built MBOOT to bring business information, staff workflows and AI assistance together without taking important decisions away from the people running the business.
          </p>
          <p className="mboot-founder__body" data-i18n="sec11_p2">
            MBOOT helps your team work from verified business records while keeping every consequential change subject to your sign-off.
          </p>

          <dl className="mboot-founder__commitments">
            <div className="mboot-founder__commitment">
              <dt data-i18n="sec11_commit1_title">Owner sign-off</dt>
              <dd data-i18n="sec11_stat1">Every financial or record-changing update passes through authorized review</dd>
            </div>
            <div className="mboot-founder__commitment">
              <dt data-i18n="founder_pilot_count">10 founding businesses</dt>
              <dd data-i18n="sec11_stat2">Hands-on onboarding cohort configured directly around your records</dd>
            </div>
          </dl>

          <div className="mboot-founder__actions">
            <p className="mboot-founder__signature">
              Quazi <span data-i18n="sec11_role">Founder, MBOOT, Dhaka</span>
            </p>
            <button type="button" onClick={() => window.openModal('booking')} className="mboot-text-action">
              <span data-i18n="sec11_link">Talk directly with me</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
