export default function ConnectedBusinessSection() {
  return (
    <section className="mboot-section mboot-section--paper mboot-connected" aria-labelledby="connected-title">
      <div className="mboot-container">
        <div className="mboot-connected__grid">
          <div className="mboot-connected__lead-col">
            <h2 id="connected-title" className="mboot-heading-lg mboot-connected__title" data-i18n="sec3_title">
              Your business tools should work together
            </h2>
          </div>

          <div className="mboot-connected__intro-col">
            <h3 className="mboot-connected__statement" data-i18n="sec3_statement_title">
              One connected business environment.
            </h3>
            <p className="mboot-connected__sublead" data-i18n="sec3_body">
              Businesses often rely on separate systems for customer conversations, documents, records and daily operations. MBOOT brings business information, AI assistance, staff workflows and connected applications into one workspace, helping teams work with better context and less fragmentation.
            </p>
          </div>

          <figure className="mboot-editorial-photo mboot-connected__media-col">
            <div className="mboot-editorial-photo__frame">
              <img
                src="/figure/356bd17d230c0e8618211baaf2a3be5b.jpg"
                alt="Two colleagues reviewing business information together on a laptop"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption data-i18n="connected_photo_caption">
              Business information, people and daily work in one view
            </figcaption>
          </figure>

          <div className="mboot-connected__aside">
            <div className="mboot-connected__principles">
              <div className="mboot-connected__principle">
                <span className="mboot-connected__word" data-i18n="sec3_one_label">One</span>
                <p data-i18n="sec3_stat1">Workspace for business information and daily work</p>
              </div>
              <div className="mboot-connected__principle">
                <span className="mboot-connected__word" data-i18n="sec3_people_label">People</span>
                <p data-i18n="sec3_stat2">Important decisions stay with authorized people</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
