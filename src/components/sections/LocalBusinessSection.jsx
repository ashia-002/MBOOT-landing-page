export default function LocalBusinessSection() {
  return (
    <section className="mboot-section mboot-section--paper mboot-local" aria-labelledby="local-title">
      <div className="mboot-container mboot-local__layout">
        <figure className="mboot-editorial-photo mboot-local__photo">
          <div className="mboot-editorial-photo__frame">
            <img
              src="/figure/local-cafe.jpg"
              alt="A warm neighborhood café counter with wooden stools prepared for daily service"
              decoding="async"
            />
          </div>
          <figcaption data-i18n="local_photo_caption">
            Configured around the way each business works
          </figcaption>
        </figure>

        <div className="mboot-local__content">
          <h2 id="local-title" className="mboot-heading-lg" data-i18n="sec9_title">
            Configured around your business
          </h2>
          <p className="mboot-lead" data-i18n="sec9_sub">
            Bangla and English, local currency, shift-based business hours, reconciliation and customer communication channels shaped around how you operate.
          </p>

          <dl className="mboot-local__details">
            <div className="mboot-local__detail">
              <dt data-i18n="loc1_title">Bangla &amp; English experience</dt>
              <dd data-i18n="loc1_desc">
                Work naturally across Bangla, English, and everyday bilingual team conversations throughout your workspace.
              </dd>
            </div>
            <div className="mboot-local__detail">
              <dt data-i18n="loc2_title">Customer communication channels</dt>
              <dd data-i18n="loc2_desc">
                Connect your WhatsApp, Messenger, and web enquiries into one organized inbox with direct handoff to your team.
              </dd>
            </div>
            <div className="mboot-local__detail">
              <dt data-i18n="loc3_title">Local currency, business hours &amp; reconciliation</dt>
              <dd data-i18n="loc3_desc">
                Configured for BDT (৳) or your local currency, shift-based business hours, and opening/closing cash drawer reconciliation.
              </dd>
            </div>
          </dl>

          <button type="button" onClick={() => window.openModal('booking')} className="mboot-text-action">
            <span data-i18n="cta_primary">Book a free setup call</span>
          </button>
        </div>
      </div>
    </section>
  );
}
